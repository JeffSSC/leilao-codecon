from fastapi import APIRouter
from models import ofertaProduto, ofertas, produto, produtos

from backend.src.backend import models

rotasProdutos = APIRouter()


@rotasProdutos.post("/produtos/")
def create_item(item: produto):

    produtos.append(item)

    return {"item": item}
