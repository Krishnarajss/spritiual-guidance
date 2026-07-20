from services.chat_service import ChatService

chat = ChatService()

response = chat.ask(

    question="How can I improve concentration?",

    user_context={

        "Occupation": "Student",

        "Goal": "Improve Focus",

        "Focus Score": 72,

        "Study Hours": 5,

        "Sleep Hours": 6,

        "Reels Hours": 2,

        "Reflection": "I procrastinated today."

    }

)

print("=" * 80)

print(response["answer"])

print("=" * 80)

print("Sources")

for verse in response["verses"]:

    print(

        verse["id"],

        verse["chapter"],

        verse["verse"]

    )