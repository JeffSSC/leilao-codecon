from fastapi import FastAPI

from src.endpoints.health import rotaHealth
from src.endpoints.ofertas import rotasOfertas
from src.endpoints.produto import rotasProdutos
from src.models import ofertaProduto, ofertas, produto
import requests

app = FastAPI()

app.include_router(rotasOfertas)
app.include_router(rotasProdutos)
app.include_router(rotaHealth)

url = "https://127.0.0.1:8001/produtos"
payload = {"produto_id": 1, "nome": "Airpod", "descricao": "teste", "preco": 250.0, "preco_minimo": 250}

response = requests.post(url, json=payload, timeout=10)


    # produto_id: int
    # nome: str
    # descricao: str
    # preco: float
    # preco_minimo: float


