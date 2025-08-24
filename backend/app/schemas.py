from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class RecipeBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    ingredients: List[str] = Field(..., min_items=1)
    method: List[str] = Field(..., min_items=1)

class RecipeCreate(RecipeBase):
    pass

class RecipeUpdate(RecipeBase):
    pass

class Recipe(RecipeBase):
    id: str = Field(alias="_id")
    createdAt: datetime
    updatedAt: datetime

    class Config:
        populate_by_name = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class RecipeResponse(BaseModel):
    success: bool
    data: Optional[Recipe] = None
    message: Optional[str] = None

class RecipesResponse(BaseModel):
    success: bool
    data: List[Recipe] = []
    message: Optional[str] = None
