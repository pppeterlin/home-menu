from motor.motor_asyncio import AsyncIOMotorClient
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import settings

class Database:
    client: AsyncIOMotorClient = None

db = Database()

async def get_database() -> AsyncIOMotorClient:
    return db.client

async def connect_to_mongo():
    db.client = AsyncIOMotorClient(settings.MONGODB_URL)
    print("Connected to MongoDB.")

async def close_mongo_connection():
    if db.client:
        db.client.close()
        print("Disconnected from MongoDB.")

def get_collection():
    return db.client[settings.DATABASE_NAME][settings.COLLECTION_NAME]
