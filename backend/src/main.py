from fastapi import FastAPI

from .endpoints.ofertas import rotasOfertas
from .endpoints.produto import rotasProdutos
from .models import ofertaProduto, ofertas, produto

app = FastAPI()

app.include_router(rotasOfertas)
app.include_router(rotasProdutos)

produtos = []
ofertas = []
