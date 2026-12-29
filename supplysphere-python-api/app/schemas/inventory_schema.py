from pydantic import BaseModel, Field

class InventoryAnalysisRequest(BaseModel):
    inventory_id: int = Field(gt=0)
    product_id: int = Field(gt=0)
    product_name: str
    warehouse_id: int = Field(gt=0)
    warehouse_name: str

    quantity_available: int = Field(ge=0)
    quantity_reserved: int = Field(ge=0)
    reorder_level: int = Field(ge=0)