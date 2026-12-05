from fastapi import FastAPI

from .endpoints.health import rotaHealth
from .endpoints.ofertas import rotasOfertas
from .endpoints.produto import rotasProdutos
from .models import ofertaProduto, ofertas, produto

app = FastAPI()

app.include_router(rotasOfertas)
app.include_router(rotasProdutos)
app.include_router(rotaHealth)

produtos = []
ofertas = []
