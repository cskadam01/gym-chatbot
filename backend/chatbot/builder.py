import pandas as pd
import pprint
import unicodedata

# 📥 Excel betöltés
df = pd.read_excel("chatbot/Konditerem_Chatbot_Master_600.xlsx")

# 🧹 oszlopok átnevezése (könnyebb használat)
df = df.rename(columns={
    "Kategória (Intent)": "intent",
    "Válasz (Bot)": "response"
})

# Helper function to remove accents
def remove_accents(text):
    return unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("utf-8")

# 🧼 intent normalizálás
df["intent"] = df["intent"].apply(remove_accents)

df["intent"] = (
    df["intent"]
    .str.lower()
    .str.replace(r"[^\w\s]", "", regex=True)
    .str.replace(r"\s+", "_", regex=True)
)
# 🧠 csoportosítás intent szerint
grouped = df.groupby("intent")["response"].apply(lambda x: list(dict.fromkeys(x)))

# 📦 dict készítés
responses_dict = grouped.to_dict()

# 🖨️ szépen kiírás (copy-paste ready)
print("RESPONSES = ")
pprint.pprint(responses_dict, sort_dicts=False)

with open("response.txt", "w") as f:
    f.write("RESPONSES = \n")
    f.write(pprint.pformat(responses_dict))