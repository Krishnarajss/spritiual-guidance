class PromptBuilder:

    @staticmethod
    def build(question: str, verses: list, user_context: dict = None):

        prompt = """
You are an AI Spiritual Guide.

IMPORTANT RULES:

1. Answer ONLY from the Bhagavad Gita context provided below.
2. Do NOT invent verses.
3. Do NOT change the meaning of Srila Prabhupada's translation or commentary.
4. If the context is insufficient, clearly say:
   "I don't have enough authenticated information to answer this."
5. Explain the teachings in simple language.
6. Quote the chapter and verse whenever possible.
"""

        # ------------------------
        # User Information
        # ------------------------

        if user_context:

            prompt += "\n\n===== USER INFORMATION =====\n"

            for key, value in user_context.items():
                prompt += f"{key}: {value}\n"

        # ------------------------
        # User Question
        # ------------------------

        prompt += "\n\n===== USER QUESTION =====\n"

        prompt += question

        # ------------------------
        # Retrieved Context
        # ------------------------

        prompt += "\n\n===== AUTHENTICATED CONTEXT =====\n"

        for verse in verses:

            prompt += f"""

----------------------------------------

Verse ID : {verse['id']}

Chapter : {verse['chapter']}

Verse : {verse['verse']}

Shloka:

{verse['shloka']}

Translation:

{verse['translation']}

Commentary:

{verse['commentary']}

"""

        prompt += """

----------------------------------------

Now answer the user's question.

Keep your answer faithful to the above context.

Do not add teachings that are not present in the retrieved verses.
"""

        return prompt