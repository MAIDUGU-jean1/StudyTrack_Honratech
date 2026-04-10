import os
from dotenv import load_dotenv

# Load env variables from .env file if it exists
load_dotenv()

class Settings:
    # Explicitly strip quotation marks and spaces that might be accidentally included in the .env file
    raw_key = os.getenv("GOOGLE_API_KEY", "")
    GOOGLE_API_KEY: str = raw_key.strip().replace('"', '').replace("'", "")
    
settings = Settings()
