from fastapi import FastAPI

from app.api.v1.admin import router as admin_router
from app.api.v1.public import router as public_router

app = FastAPI(title="Car Resale API", version="0.1.0")
app.include_router(public_router, prefix="/api/v1")
app.include_router(admin_router, prefix="/api/v1/admin")


@app.get("/health", tags=["health"])
def health_check() -> dict[str, str]:
    return {"status": "ok"}
