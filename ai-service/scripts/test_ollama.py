from services.retriever import GitaRetriever
from services.prompt_builder import PromptBuilder
from services.ollama_client import OllamaClient

question = "How can I improve focus?"

retriever = GitaRetriever()

verses = retriever.retrieve(question)

prompt = PromptBuilder.build(
    question=question,
    verses=verses
)

client = OllamaClient()

answer = client.generate(prompt)

print("=" * 80)

print(answer)

print("=" * 80)