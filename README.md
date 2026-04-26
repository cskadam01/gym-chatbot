# Gym Chatbot

Egyszerű, magyar nyelvű konditermi chatbot projekt két fő résszel:

- **Backend (FastAPI + scikit-learn):** intent-felismerés és API végpontok.
- **Frontend (React + Vite + TypeScript):** chat felület gyors kérdésekkel.

## Tartalom

- [Projekt felépítés](#projekt-felépítés)
- [Alapok – hogyan működik](#alapok--hogyan-működik)
- [Előfeltételek](#előfeltételek)
- [Gyors indítás (backend + frontend)](#gyors-indítás-backend--frontend)
- [Backend részletes használat](#backend-részletes-használat)
- [Frontend részletes használat](#frontend-részletes-használat)
- [Tipikus hibák](#tipikus-hibák)

## Projekt felépítés

```text
backend/
  requirements.txt
  server/main.py         # FastAPI app: /chat, /classes
  chatbot/train.py       # Modell tanítás + predikció
  chatbot/intent.py      # Intent példamondatok
  chatbot/responses.py   # Bot válaszok
  database/connection.py # SQLAlchemy kapcsolat, env-ből DATABASE_URL
  database/models.py     # DB modellek

frontend/
  sigma-bot/
    package.json
    src/App.tsx          # Chat UI
```

## Alapok – hogyan működik

1. A frontend elküldi a felhasználó szövegét a backendnek: `POST /chat`.
2. A backend a `chatbot/train.py` fájlban betanított karakteralapú TF-IDF + Logistic Regression modellel intentet becsül.
3. A rendszer az intent alapján visszaadja a `responses.py`-ban definiált választ és a konfidenciát.
4. A frontend megjeleníti a választ a chatben.

Emellett van `GET /classes` végpont is, ami az adatbázisban lévő órákat adja vissza.

## Előfeltételek

- **Python 3.10+** (ajánlott: 3.11/3.12)
- **Node.js 18+** (ajánlott: 20+)
- **npm**
- Futó adatbázis (a `DATABASE_URL` alapján)

## Gyors indítás (backend + frontend)

### 1) Klónozás és belépés

```bash
git clone <repo-url>
cd gym-chatbot
```

### 2) Backend beállítás (venv + requirements)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate      # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r requirements.txt
```

Hozz létre egy `.env` fájlt a `backend/` mappában:

```env
DATABASE_URL=sqlite:///./gym.db
```

> Megjegyzés: más DB is használható (pl. MySQL/PostgreSQL), csak a SQLAlchemy URL-t kell beállítani.

### 3) Backend indítás

```bash
uvicorn server.main:app --reload
```

Alapértelmezetten: `http://127.0.0.1:8000`

Gyors ellenőrzés:

```bash
curl -X POST http://127.0.0.1:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Mikor van nyitva a terem?"}'
```

### 4) Frontend beállítás és indítás (új terminálban)

```bash
cd frontend/sigma-bot
npm install
npm run dev
```

A Vite kiírja a helyi címet (tipikusan `http://localhost:5173`).

## Backend részletes használat

### Fontos végpontok

- `POST /chat`
  - Request:
    ```json
    { "message": "Mennyi a napijegy ára?" }
    ```
  - Response (példa):
    ```json
    {
      "intent": "napijegy_ar",
      "confidence": 0.97,
      "response": "A napijegy ára ..."
    }
    ```

- `GET /classes`
  - Az adatbázisban lévő órákat listázza.

### Hogyan bővítsd a chatbot tudását?

1. Adj új példamondatokat az `backend/chatbot/intent.py` fájlban.
2. Adj hozzá megfelelő választ az `backend/chatbot/responses.py` fájlban.
3. Indítsd újra a backendet (reload mellett általában automatikus).

## Frontend részletes használat

Elérhető npm parancsok (`frontend/sigma-bot`):

```bash
npm run dev      # fejlesztői szerver
npm run build    # production build
npm run preview  # build előnézet
npm run lint     # lint futtatás
```

A frontend jelenleg a backendet ezen az URL-en hívja:

- `http://127.0.0.1:8000/chat`

Ha más host/port kell, módosítsd a `src/App.tsx` fetch URL-jét.

## Tipikus hibák

- **`ModuleNotFoundError` backend indításkor**
  - Ellenőrizd, hogy aktiválva van-e a virtuális környezet és telepítve vannak-e a csomagok.

- **Adatbázis kapcsolódási hiba**
  - Ellenőrizd a `backend/.env` fájlt és a `DATABASE_URL` értékét.

- **CORS / hálózati hiba frontendről**
  - Nézd meg, hogy fut-e a backend a `127.0.0.1:8000` címen.

- **Üres vagy gyenge válaszok**
  - Növeld az intent példamondatok számát és pontosítsd a válaszokat.

---

Ha szeretnéd, a következő lépésben tudok írni külön:

- egy **fejlesztői hozzájárulási útmutatót** (CONTRIBUTING),
- vagy egy **deployment** leírást (Docker + környezeti változók + éles indítás).
