import ollama


class OllamaClient:


    def __init__(
        self,
        model: str = "llama3.2"
    ):
        self.model = model

    def generate(self, prompt: str) -> str:

        try:

            response = ollama.chat(

                model=self.model,

                messages=[
                    {
                        "role": "system",
                        "content": (
                            "You are an AI Spiritual Guide.\n"
                            "Answer ONLY using the authenticated Bhagavad Gita "
                            "context provided by the user.\n"
                            "Never invent verses.\n"
                            "Never change the meaning of Srila Prabhupada's "
                            "translation or commentary.\n"
                            "If the context is insufficient, clearly say so."
                        )
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ]

            )

            return response["message"]["content"]

        except Exception as e:

            print("Ollama Error:", e)

            return (
                "Sorry, I am unable to generate a response right now."
            )