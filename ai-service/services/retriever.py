from pathlib import Path

import chromadb
import ollama


class GitaRetriever:

    def __init__(self):

        # Connect to ChromaDB
        self.client = chromadb.PersistentClient(
            path=str(Path(__file__).parent.parent / "db")
        )

        # Load collection
        self.collection = self.client.get_collection(
            name="bhagavad_gita"
        )

    def retrieve(self, question: str, top_k: int = 5):

        # Generate embedding for user's question
        response = ollama.embed(
            model="nomic-embed-text",
            input=question
        )

        query_embedding = response["embeddings"][0]

        # Search ChromaDB
        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k
        )

        verses = []

        ids = results["ids"][0]
        documents = results["documents"][0]
        metadatas = results["metadatas"][0]
        distances = results["distances"][0]

        for verse_id, doc, meta, distance in zip(
            ids,
            documents,
            metadatas,
            distances
        ):

            verses.append({

                "id": verse_id,

                "chapter": meta["chapter"],

                "verse": meta["verse"],

                "shloka": meta.get("shloka", ""),

                "translation": meta.get("translation", ""),

                "commentary": meta.get("commentary", ""),

                "distance": distance,

                "document": doc
            })

        return verses