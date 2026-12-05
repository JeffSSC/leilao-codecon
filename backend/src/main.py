import requests
from fastapi import FastAPI

from src.endpoints.health import rotaHealth
from src.endpoints.ofertas import rotasOfertas
from src.endpoints.produto import rotasProdutos
from src.models import ofertaProduto, ofertas, produto

app = FastAPI()

app.include_router(rotasOfertas)
app.include_router(rotasProdutos)
app.include_router(rotaHealth)

# produto_id: int
# nome: str
# descricao: str
# preco: float
# preco_minimo: float
