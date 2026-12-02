from fastapi import APIRouter
from models import ofertaProduto, ofertas, produto
from .core.database import produtos, ofertas
# from backend.src.backend import models

rotasOfertas = APIRouter()


@rotasOfertas.get("/items/")
def read_items():
    return {"items": produtos}


@rotasOfertas.post("/ofertas/")
def create_oferta(oferta: ofertaProduto):
    ofertas.append(oferta)
    for produto in produtos:
        if produto.produto_id == oferta.produto_id:
            if oferta.oferta_total >= produto.preco_minimo:
                return {"oferta": oferta}

            else:
                return {"error": "Oferta abaixo do preço mínimo"}

    return {"error": "Produto não encontrado"}
