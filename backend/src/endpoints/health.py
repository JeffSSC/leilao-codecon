from fastapi import APIRouter

rotaHealth = APIRouter()


@rotaHealth.get("/health/")
def health():
    return {"message": "Ta vivo"}
