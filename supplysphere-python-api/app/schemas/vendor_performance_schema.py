from pydantic import BaseModel, Field


class VendorPerformanceRequest(BaseModel):
    vendor_id: int
    vendor_name: str

    total_quotations: int = Field(ge=0)
    total_rfqs_participated: int = Field(ge=0)
    total_contracts_awarded: int = Field(ge=0)
    total_purchase_orders: int = Field(ge=0)

    total_quotation_amount: float = Field(ge=0)