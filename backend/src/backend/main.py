from fastapi import FastAPI
from endpoints.ofertas import rotasOfertas
from endpoints.produto import rotasProdutos
app = FastAPI()

app.include_router(rotasOfertas)
app.include_router(rotasProdutos)





