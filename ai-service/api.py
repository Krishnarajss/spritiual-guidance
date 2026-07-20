from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas.request import AskRequest

from services.chat_service import ChatService

app = FastAPI(
    title="Spiritual AI Service",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

chat_service = ChatService()


@app.get("/")
def home():
    return {
        "message": "AI Service Running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.post("/ask")
def ask(request: AskRequest):

    result = chat_service.ask(
        question=request.question,
        user_context=request.userContext
    )

    return result