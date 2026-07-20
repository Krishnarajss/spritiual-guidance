from services.retriever import GitaRetriever

retriever = GitaRetriever()

question = "How can I improve concentration?"

results = retriever.retrieve(question)

print("=" * 80)
print("Question:", question)
print("=" * 80)

for verse in results:

    print()

    print("ID :", verse["id"])

    print("Chapter :", verse["chapter"])

    print("Verse :", verse["verse"])

    print("Translation:\n")

    print(verse["translation"])

    print("\nCommentary:\n")

    print(verse["commentary"])

    print("-" * 80)