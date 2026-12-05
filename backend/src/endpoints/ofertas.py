from fastapi import APIRouter

from src.models import ofertaProduto, ofertas
from src.core.database import bancoOfertas, bancoProdutos
rotasOfertas = APIRouter()


@rotasOfertas.get("/ofertas/")
def read_items():
    return {"items": bancoOfertas}


@rotasOfertas.post("/ofertas/")
def create_oferta(oferta: ofertaProduto):
    bancoOfertas.append(oferta)
    for produto in bancoProdutos:
        if produto.produto_id == oferta.produto_id:
            if oferta.oferta_total >= produto.preco_minimo:
                return {"oferta": oferta}

            else:
                return {"error": "Oferta abaixo do preço mínimo"}

    return {"error": "Produto não encontrado"}
