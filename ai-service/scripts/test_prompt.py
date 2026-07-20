from services.retriever import GitaRetriever
from services.prompt_builder import PromptBuilder

question = "How can I control anger?"

retriever = GitaRetriever()

verses = retriever.retrieve(question)

prompt = PromptBuilder.build(
    question=question,
    verses=verses
)

print(prompt)