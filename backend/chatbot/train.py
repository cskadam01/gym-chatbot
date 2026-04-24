from chatbot.intent import INTENTS
from chatbot.responses import RESPONSES
from sklearn.feature_extraction.text import TfidfVectorizer
import numpy as np
from sklearn.linear_model import LogisticRegression
import unicodedata

# --- Helpers ---
def normalize(text):
    text = text.lower()
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("utf-8")
    return text

# válaszok intentenként



X = []
y = []

for intent, examples in INTENTS.items():
    for text in examples:
        X.append(normalize(text))
        y.append(intent)


# 1. szöveg -> vektor
vectorizer = TfidfVectorizer(
    analyzer="char_wb",      # karakter alapú (jobb magyarhoz)
    ngram_range=(3, 5),       # 3-5 karakteres minták
    max_features=5000         # több feature
)
X_vec = vectorizer.fit_transform(X)

# 2. modell tanítás
model = LogisticRegression(max_iter=1000)
model.fit(X_vec, y)



# --- Prediction ---
def predict_intent(text, threshold=0.0):
    vec = vectorizer.transform([normalize(text)])
    probs = model.predict_proba(vec)[0]

    best_idx = int(np.argmax(probs))
    intent = model.classes_[best_idx]
    confidence = probs[best_idx]

    if confidence < threshold:
        return None, confidence

    return intent, confidence

# If you still need this, keep as is:
def predict_intent_with_confidence(text):
    vec = vectorizer.transform([normalize(text)])
    probs = model.predict_proba(vec)[0]

    best_idx = int(np.argmax(probs))
    intent = model.classes_[best_idx]
    confidence = probs[best_idx]

    return intent, confidence


# --- Simple test loop ---
if __name__ == "__main__":
    while True:
        chat = input("adj meg szöveget: ")
        intent, conf = predict_intent(chat)

        if intent is None:
            print(f"Nem vagyok biztos ({conf:.2f}). Fogalmazd újra!")
        else:
            print(f"Intent: {intent} (conf: {conf:.2f})")