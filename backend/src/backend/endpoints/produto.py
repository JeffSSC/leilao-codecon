from fastapi import APIRouter
from models import ofertaProduto, ofertas, produto

# from backend.src.backend import models
from .core.database import produtos, ofertas

rotasProdutos = APIRouter()


@rotasProdutos.post("/produtos/")
def create_item(item: produto):

    produtos.append(item)

    return {"item": item}

@rotasProdutos.get("/produtos/")
def read_items():
    return {"items": produtos}
