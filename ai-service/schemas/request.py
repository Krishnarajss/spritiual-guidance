from pydantic import BaseModel

class AskRequest(BaseModel):
    question: str
    userContext: dict | None = None







