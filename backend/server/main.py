from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database.models import Class
# 👉 ezt majd később külön fájlba szervezzük
from chatbot.train import predict_intent
from chatbot.intent import INTENTS
from chatbot.responses import RESPONSES
from database.connection import get_db
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


# request modell
class ChatRequest(BaseModel):
    message: str


# válaszok (egyelőre itt)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # fejlesztéshez ok
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/chat")
def chat(req: ChatRequest):
    intent, confidence = predict_intent(req.message)

    if intent is None:
        return {
            "intent": None,
            "confidence": confidence,
            "response": "Nem vagyok biztos a válaszban, kérlek fogalmazd újra!"
        }

    response = RESPONSES.get(intent)

    # ha nincs konkrét válasz az intenthez
    if response is None:
        return {
            "intent": intent,
            "confidence": confidence,
            "response": "Ehhez még nincs válasz beállítva."
        }

    return {
        "intent": intent,
        "confidence": confidence,
        "response": response
    }

@app.get("/classes")
def get_classes(db: Session = Depends(get_db)):
    classes = db.query(Class).all()
    return classes