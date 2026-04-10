from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.route import study

app = FastAPI(
    title="AI Study Assistant",
    description="A multi-agent AI pipeline for structural learning",
    version="1.0.0"
)

# Setup CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For dev purposes only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the Study router
app.include_router(study.router, prefix="/api", tags=["Study"])

@app.get("/")
def read_root():
    return {"message": "AI Study Assistant Backend is up and running. Visit /docs for Swagger UI."}
