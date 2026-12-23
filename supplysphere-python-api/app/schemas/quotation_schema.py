from pydantic import BaseModel, Field
from typing import List


class VendorQuotation(BaseModel):
    vendor_id: int
    vendor_name: str
    quotation_id: int
    quoted_amount: float = Field(gt=0)


class QuotationAnalysisRequest(BaseModel):
    rfq_id: int
    rfq_number: str
    budget: float = Field(gt=0)
    quotations: List[VendorQuotation] = Field(min_length=1)