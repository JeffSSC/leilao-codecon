from fastapi import FastAPI, include_router
from classes import produto, ofertaProduto, ofertas
from endpoints.ofertas import rotasOfertas
from endpoints.produto import rotasProdutos
app = FastAPI()

app.include_router(rotasOfertas)
app.include_router(rotasProdutos)

produtos = []
ofertas = []




