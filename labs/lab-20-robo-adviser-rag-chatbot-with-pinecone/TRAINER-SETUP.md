# Lab 20 trainer setup

| Resource | Spec | Notes |
|---|---|---|
| Pinecone (per learner, default) | Each learner: free Starter account at app.pinecone.io, API key `pcsk_…`; they run `python3 ingest_products.py` | Creates serverless index `lab20-quillmere-products` (aws / us-east-1, integrated embedding `llama-text-embed-v2`, field_map text → `chunk_text`, 1024 dims, cosine), 20 records, numeric metadata `risk_class` |
| Pinecone (shared fallback) | Trainer runs the script once with the trainer's key; gives learners the printed search URL and a key **on the whiteboard / chat only** | Never commit or upload the key. Rotate it after class |
| Copilot Studio environment | `TGS-2026065050-Generative AI for Finance and Fintech` with Copilot Credits | Agent node runs |
| Python | 3.8+ on learner laptops; standard library only | Windows: `py ingest_products.py` |

Reference copy (optional): build `Lab 20 - Robo-Adviser RAG (DO NOT DELETE)` in the course environment with a
**placeholder** key so its runs fail at the HTTP node with *Unauthorized*; learners compare the request shape
in Activity without being able to spend the trainer's Pinecone quota.

After class: delete the shared index or rotate the key; turn off learners' Lab 20 workflows (Anyone can call the URL).
