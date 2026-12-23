from pydantic import BaseModel, Field
from typing import Optional


class AIActivityCreate(BaseModel):

    request_type: str = Field(min_length=1)

    reference: Optional[str] = None

    model: Optional[str] = None

    status: str = Field(min_length=1)

    confidence: Optional[float] = Field(
        default=None,
        ge=0,
        le=100
    )

    reasoning: Optional[str] = None

    source: Optional[str] = None