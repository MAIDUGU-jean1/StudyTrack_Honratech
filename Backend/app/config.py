import os
from dotenv import load_dotenv

# Load env variables from .env file if it exists
load_dotenv()

class Settings:
    GOOGLE_API_KEY: str = os.getenv("GOOGLE_API_KEY", "")
    
settings = Settings()
