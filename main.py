from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/players")
def get_players():
    players = [
        {
            "name": "Lionel Messi",
            "price": 500000,
            "stamina": 95,
            "progress": 97,
            "image": "https://example.com/messi.png"
        },
        {
            "name": "Cristiano Ronaldo",
            "price": 480000,
            "stamina": 92,
            "progress": 96,
            "image": "https://example.com/ronaldo.png"
        },
        {
            "name": "Neymar Jr",
            "price": 420000,
            "stamina": 90,
            "progress": 94,
            "image": "https://example.com/neymar.png"
        },
        {
            "name": "Kylian Mbappé",
            "price": 450000,
            "stamina": 93,
            "progress": 95,
            "image": "https://example.com/mbappe.png"
        },
        {
            "name": "Kevin De Bruyne",
            "price": 400000,
            "stamina": 88,
            "progress": 91,
            "image": "https://example.com/debruyne.png"
        }
    ]
    return players