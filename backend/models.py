from pydantic import BaseModel, Field
from typing import List
from decimal import Decimal

class Products(BaseModel):
    product_name: str = Field(min_length=3, max_length=100)
    brand: str = Field(min_length=2, max_length=50)
    category: str = Field(min_length=2, max_length=80)
    description: str | None = Field(max_length=255)
    url_image: str | None = Field(max_length=500)
    height: int = Field(ge=1, le=32767)
    length: int = Field(ge=1, le=32767)
    width: int = Field(ge=1, le=32767)
    weight: Decimal = Field(ge=0.001, le=999.999, max_digits=6, decimal_places=3)

    class Config:
        json_encoders = {
            Decimal: float
        }

class ProductsGet(BaseModel):
    id: int
    product_name: str
    brand: str
    category: str
    description: str | None
    url_image: str | None
    height: int
    length: int
    width: int
    weight: Decimal

    class Config:
        json_encoders = {
            Decimal: float
        }

class ProductDashboard(BaseModel):
    id: int
    product_name: str
    brand: str
    height: int
    length: int
    width: int
    weight: Decimal

    class Config:
        json_encoders = {
            Decimal: float
        }

class MessageResponse(BaseModel):
    message: str

class ProductResponse(BaseModel):
    message: str
    product: ProductsGet

class ProductsListRespose(BaseModel):
    message: str
    products: List[ProductsGet]

class ProductDashboardResponse(BaseModel):
    message: str
    product: ProductDashboard

class ProductsListDashboardResponse(BaseModel):
    message: str
    products: List[ProductDashboard]