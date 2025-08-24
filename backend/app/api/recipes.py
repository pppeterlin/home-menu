from fastapi import APIRouter, HTTPException
from typing import List
from datetime import datetime
import random
from bson import ObjectId

from app.schemas import RecipeCreate, RecipeUpdate, Recipe, RecipeResponse, RecipesResponse
from app.database import get_collection

router = APIRouter(prefix="/api/recipes", tags=["recipes"])

@router.get("/", response_model=RecipesResponse)
async def get_recipes():
    """獲取所有菜單"""
    try:
        collection = get_collection()
        cursor = collection.find()
        recipes = []
        async for doc in cursor:
            doc["_id"] = str(doc["_id"])
            recipes.append(Recipe(**doc))
        
        return RecipesResponse(
            success=True,
            data=recipes,
            message=f"成功獲取 {len(recipes)} 個菜單"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"獲取菜單失敗: {str(e)}")

@router.post("/", response_model=RecipeResponse)
async def create_recipe(recipe: RecipeCreate):
    """新增菜單"""
    try:
        collection = get_collection()
        now = datetime.utcnow()
        
        recipe_data = recipe.dict()
        recipe_data["createdAt"] = now
        recipe_data["updatedAt"] = now
        
        result = await collection.insert_one(recipe_data)
        recipe_data["_id"] = str(result.inserted_id)
        
        return RecipeResponse(
            success=True,
            data=Recipe(**recipe_data),
            message="菜單新增成功"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"新增菜單失敗: {str(e)}")

@router.put("/{recipe_id}", response_model=RecipeResponse)
async def update_recipe(recipe_id: str, recipe: RecipeUpdate):
    """更新菜單"""
    try:
        collection = get_collection()
        
        # 檢查菜單是否存在
        existing = await collection.find_one({"_id": ObjectId(recipe_id)})
        if not existing:
            raise HTTPException(status_code=404, detail="菜單不存在")
        
        # 更新菜單
        update_data = recipe.dict()
        update_data["updatedAt"] = datetime.utcnow()
        
        await collection.update_one(
            {"_id": ObjectId(recipe_id)},
            {"$set": update_data}
        )
        
        # 獲取更新後的菜單
        updated = await collection.find_one({"_id": ObjectId(recipe_id)})
        updated["_id"] = str(updated["_id"])
        
        return RecipeResponse(
            success=True,
            data=Recipe(**updated),
            message="菜單更新成功"
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"更新菜單失敗: {str(e)}")

@router.delete("/{recipe_id}", response_model=RecipeResponse)
async def delete_recipe(recipe_id: str):
    """刪除菜單"""
    try:
        collection = get_collection()
        
        # 檢查菜單是否存在
        existing = await collection.find_one({"_id": ObjectId(recipe_id)})
        if not existing:
            raise HTTPException(status_code=404, detail="菜單不存在")
        
        # 刪除菜單
        await collection.delete_one({"_id": ObjectId(recipe_id)})
        
        existing["_id"] = str(existing["_id"])
        
        return RecipeResponse(
            success=True,
            data=Recipe(**existing),
            message="菜單刪除成功"
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"刪除菜單失敗: {str(e)}")

@router.get("/random", response_model=RecipeResponse)
async def get_random_recipe():
    """隨機選擇菜單"""
    try:
        collection = get_collection()
        
        # 獲取所有菜單
        cursor = collection.find()
        recipes = []
        async for doc in cursor:
            recipes.append(doc)
        
        if not recipes:
            raise HTTPException(status_code=404, detail="沒有可用的菜單")
        
        # 隨機選擇一個菜單
        random_recipe = random.choice(recipes)
        random_recipe["_id"] = str(random_recipe["_id"])
        
        return RecipeResponse(
            success=True,
            data=Recipe(**random_recipe),
            message="隨機選菜成功"
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"隨機選菜失敗: {str(e)}")
