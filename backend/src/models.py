from pydantic import BaseModel


class ofertaProduto(BaseModel):

    produto_id: int
    oferta_total: float
    oferta_minima: float
    usuario_id: int


class ofertas(BaseModel):

    produto_id: int
    ofertas: list[ofertaProduto]


class produto(BaseModel):
    produto_id: int
    nome: str
    descricao: str
    preco: float
    preco_minimo: float


class produtos(BaseModel):
    pass
