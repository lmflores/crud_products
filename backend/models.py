from pydantic import BaseModel, Field, model_validator
from decimal import Decimal
from typing import Optional

class Products(BaseModel):
    product_name: str = Field(max_length=100)
    brand: str = Field(max_length=50)
    category: str = Field(max_length=80)
    description: str = Field(max_length=255)
    url_image: Optional[str] = Field(max_length=500)
    height: int = Field(ge=1, le=32767)
    length: int = Field(ge=1, le=32767)
    width: int = Field(ge=1, le=32767)
    weight: Decimal = Field(ge=0.001, le=999.999, max_digits=6, decimal_places=3)

    @model_validator(mode="after")
    def check_volume(self) -> 'Products':
        if self.height == 0 or self.length == 0 or self.width == 0:
            raise ValueError("El volumen del producto no puede ser cero.")
        return self

    class Config:
        json_encoders = {
            Decimal: float
        }

