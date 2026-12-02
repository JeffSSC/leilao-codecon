

from backend.src.backend import classes
from classes import produto, ofertaProduto, ofertas, produtos
from fastapi import APIRouter

rotasProdutos = APIRouter()


@rotasProdutos.post("/produtos/")
def create_item(item: produto):

    produtos.append(item)

    return {"item": item}