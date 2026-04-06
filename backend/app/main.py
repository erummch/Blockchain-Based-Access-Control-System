from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, engine
from app.routers import access, auth, chain, portal
from app.startup_tasks import run_startup_tasks

app = FastAPI(title=settings.app_name, version="0.3.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(portal.router)
app.include_router(access.router)
app.include_router(chain.router)


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)
    run_startup_tasks()


@app.get("/health")
def health():
    return {"status": "ok", "service": settings.app_name}
