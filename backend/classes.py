from pydantic import BaseModel

class ofertaProduto(BaseModel):

    produto_id: int
    oferta_total: float
    oferta_minima: float
    usuario_id: int


class ofertas(BaseModel):

    produto_id: int
    ofertas: list[ofertaProduto]

