from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.database import connect_to_mongo, close_mongo_connection
from app.api.recipes import router as recipes_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # 啟動時連接資料庫
    await connect_to_mongo()
    yield
    # 關閉時斷開資料庫連接
    await close_mongo_connection()

app = FastAPI(
    title="家庭菜單 API",
    description="家庭菜單管理的後端 API 服務",
    version="1.0.0",
    lifespan=lifespan
)

# 配置 CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],  # Vue 開發伺服器
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 註冊路由
app.include_router(recipes_router)

@app.get("/")
async def root():
    return {"message": "家庭菜單 API 服務運行中"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
