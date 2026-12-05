from fastapi import APIRouter

from src.models import ofertaProduto, ofertas, produto, produtos
from src.core.database  import bancoProdutos

rotasProdutos = APIRouter()


@rotasProdutos.post("/produtos/")
def create_item(item: produto):

    bancoProdutos.append(item)

    return {"item": item}

