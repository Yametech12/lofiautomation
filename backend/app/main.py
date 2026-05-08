from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware

from app.api.v1.routes import router as v1_router


class CORSPatchMiddleware(BaseHTTPMiddleware):
    """
    Patches FastAPI's CORS handling to also cover 405 and 404 responses.
    FastAPI's built-in CORS middleware only fires for successfully dispatched routes,
    so rejected OPTIONS requests (405) never get CORS headers by default.
    """

    async def dispatch(self, request, call_next):
        response = await call_next(request)
        origin = request.headers.get("origin", "")
        if origin in ("http://localhost:3000", "http://localhost:3001"):
            response.headers["Access-Control-Allow-Origin"] = origin
            response.headers["Access-Control-Allow-Credentials"] = "true"
            response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, PATCH, OPTIONS"
            response.headers["Access-Control-Allow-Headers"] = "*"
        return response


app = FastAPI(title="AI Lofi Platform API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_middleware(CORSPatchMiddleware)
app.include_router(v1_router)
