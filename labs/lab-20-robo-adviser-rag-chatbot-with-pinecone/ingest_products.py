#!/usr/bin/env python3
"""
Lab 20 - load the 20 Quillmere product sheets into Pinecone (the INGESTION half of RAG). Run it ONCE.

What it does, in order:
  1. Creates a serverless index with an INTEGRATED embedding model (llama-text-embed-v2, 1024 dimensions):
     Pinecone embeds the text server-side, so you upload words, not numbers.
  2. Waits for the index to become Ready.
  3. Uploads the 20 product sheets, one record each, WHOLE (no chunking), with the risk class stored as a
     number so the workflow can FILTER by it (risk_class <= the client's profile).
  4. Verifies: counts the records, then runs three searches, one of them filtered.

Usage (standard library only, Python 3.8+):
    export PINECONE_API_KEY=pcsk_...          # macOS / Linux   (Windows: set PINECONE_API_KEY=pcsk_...)
    python3 ingest_products.py
    python3 ingest_products.py --recreate     # delete the index and rebuild it

Synthetic training data: Quillmere Financial Planners and every product are fictitious.
"""
import argparse
import glob
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

INDEX_NAME = "lab20-quillmere-products"
EMBED_MODEL = "llama-text-embed-v2"   # Pinecone-hosted: 1024 dimensions, 2,048-token input limit
TEXT_FIELD = "chunk_text"             # MUST match field_map below; any other name stores NO vector, with NO error
NAMESPACE = "__default__"             # the default namespace, spelled out for the records API path
CLOUD, REGION = "aws", "us-east-1"
API_VERSION = "2025-04"

HERE = os.path.dirname(os.path.abspath(__file__))
SHEETS = os.path.join(HERE, "data", "product-sheets")
KEY = os.environ.get("PINECONE_API_KEY", "").strip()
if not KEY:
    sys.exit("PINECONE_API_KEY is not set.\n  export PINECONE_API_KEY=pcsk_...   (app.pinecone.io > API keys)")


def call(url, method="GET", body=None, ctype="application/json", raw=False):
    data = body if raw else (json.dumps(body).encode() if body is not None else None)
    req = urllib.request.Request(url, data=data, method=method, headers={
        "Api-Key": KEY, "Content-Type": ctype, "X-Pinecone-Api-Version": API_VERSION})
    try:
        with urllib.request.urlopen(req) as r:
            txt = r.read().decode()
            return r.status, (json.loads(txt) if txt.strip() else {})
    except urllib.error.HTTPError as e:
        return e.code, {"error": e.read().decode()[:400]}


def create_index(recreate=False):
    status, existing = call(f"https://api.pinecone.io/indexes/{INDEX_NAME}")
    if status == 200 and recreate:
        print(f"  deleting existing index '{INDEX_NAME}' ...")
        call(f"https://api.pinecone.io/indexes/{INDEX_NAME}", method="DELETE")
        time.sleep(8)
        status = 404
    if status == 200:
        if not existing.get("embed"):
            sys.exit("  This index has NO integrated embedding model. Re-run with --recreate.")
        print(f"  index '{INDEX_NAME}' already exists ({existing['dimension']} dims, {existing['embed']['model']})")
        return existing["host"]
    print(f"  creating '{INDEX_NAME}' with integrated embedding ...")
    status, body = call("https://api.pinecone.io/indexes/create-for-model", method="POST", body={
        "name": INDEX_NAME, "cloud": CLOUD, "region": REGION,
        # field_map IS the embedding configuration: Pinecone embeds whatever arrives in chunk_text.
        "embed": {"model": EMBED_MODEL, "field_map": {"text": TEXT_FIELD}}})
    if status not in (200, 201):
        sys.exit(f"  create failed ({status}): {body}")
    print(f"    dimension : {body['dimension']}      <- chosen by the model, not by you")
    print(f"    embedding : {body['embed']['model']}")
    print(f"    metric    : {body['metric']}")
    return body["host"]


def wait_ready():
    for _ in range(40):
        _, b = call(f"https://api.pinecone.io/indexes/{INDEX_NAME}")
        if b.get("status", {}).get("state") == "Ready":
            return
        time.sleep(3)
    sys.exit("  index never became Ready")


def field(text, name):
    m = re.search(rf"^{re.escape(name)}:\s*(.+)$", text, flags=re.M)
    return m.group(1).strip() if m else ""


def upload(host):
    files = sorted(glob.glob(os.path.join(SHEETS, "*.txt")))
    if not files:
        sys.exit(f"  no .txt files in {SHEETS}")
    lines, longest = [], 0
    for path in files:
        text = open(path, encoding="utf-8").read()
        longest = max(longest, len(text))
        code = field(text, "Product code")
        risk = int(field(text, "Risk class").split()[0])
        # ONE RECORD PER PRODUCT SHEET, WHOLE: the chunking decision. Everything except chunk_text is metadata
        # that a search can return and FILTER on.
        lines.append(json.dumps({
            "_id": code,
            TEXT_FIELD: text,
            "product_code": code,
            "product_name": field(text, "Product name"),
            "product_type": field(text, "Product type"),
            "risk_class": risk,            # a NUMBER, so the workflow can filter with $lte
            "source": os.path.basename(path),
        }))
    print(f"  {len(lines)} product sheets, longest {longest} characters (~{longest // 4} tokens, under the 2,048 limit)")
    payload = ("\n".join(lines) + "\n").encode()   # NDJSON: one object per line, no array, no commas
    status, body = call(f"https://{host}/records/namespaces/{NAMESPACE}/upsert", method="POST", body=payload,
                        ctype="application/x-ndjson", raw=True)
    if status not in (200, 201):
        sys.exit(f"  upload failed ({status}): {body}")
    print(f"  uploaded - HTTP {status}")


def verify(host):
    time.sleep(8)   # eventually consistent
    _, stats = call(f"https://{host}/describe_index_stats", method="POST", body={})
    print(f"  records in index: {stats.get('totalVectorCount')}")
    tests = [("What is the minimum investment for the Global Income Balanced Fund?", None),
             ("Which products can I buy with CPF Ordinary Account savings?", 2),
             ("Tell me about the Technology Innovators Fund.", 1)]
    for q, risk in tests:
        query = {"inputs": {"text": q}, "top_k": 3}
        if risk:
            query["filter"] = {"risk_class": {"$lte": risk}}
        status, body = call(f"https://{host}/records/namespaces/{NAMESPACE}/search", method="POST",
                            body={"query": query, "fields": ["product_code", "product_name", "risk_class"]})
        print(f"\n    Q: {q}" + (f"   [filter risk_class <= {risk}]" if risk else ""))
        if status != 200:
            print(f"       search failed ({status}): {body}")
            continue
        for h in body["result"]["hits"]:
            f = h["fields"]
            print(f"       {h['_score']:.3f}  {f['product_code']}  risk {f['risk_class']}  {f['product_name']}")
    print()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--recreate", action="store_true", help="delete the index first and rebuild it")
    a = ap.parse_args()
    print("\nSTEP 1  Create the index (integrated embedding)")
    host = create_index(a.recreate)
    wait_ready()
    print(f"  host: {host}\n\nSTEP 2  Upload the product sheets as TEXT")
    upload(host)
    print("\nSTEP 3  Verify")
    verify(host)
    print("Done. Paste this URL into your workflow's HTTP node (URI):\n")
    print(f"  https://{host}/records/namespaces/{NAMESPACE}/search\n")
