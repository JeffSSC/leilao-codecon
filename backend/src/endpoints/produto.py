from fastapi import APIRouter

from ..models import ofertaProduto, ofertas, produto, produtos

rotasProdutos = APIRouter()


@rotasProdutos.post("/produtos/")
def create_item(item: produto):

    produtos.append(item)

    return {"item": item}
