from services.retriever import GitaRetriever
from services.prompt_builder import PromptBuilder
from services.ollama_client import OllamaClient


class ChatService:

    def __init__(self):

        self.retriever = GitaRetriever()

        self.ollama = OllamaClient()

    def ask(
        self,
        question: str,
        user_context: dict | None = None
    ):

        # Step 1
        verses = self.retriever.retrieve(question)

        # Step 2
        prompt = PromptBuilder.build(
            question=question,
            verses=verses,
            user_context=user_context
        )

        # Step 3
        answer = self.ollama.generate(prompt)

        return {
    "answer": answer,
    "sources": [
        {
            "id": v["id"],
            "chapter": v["chapter"],
            "verse": v["verse"]
        }
        for v in verses
    ]
}