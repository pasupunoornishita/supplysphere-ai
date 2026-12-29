from fastapi import APIRouter, HTTPException
from app.schemas.inventory_schema import (InventoryAnalysisRequest)
from app.services.inventory_analysis_service import (analyze_inventory)
from app.schemas.activity_schema import AIActivityCreate
from app.services.activity_service import create_activity

router = APIRouter(
    prefix="/api/ai",
    tags=["Inventory Analysis"]
)

@router.post("/inventory-analysis")
def analyze_stock(request: InventoryAnalysisRequest):

    if request.quantity_reserved > request.quantity_available:
        raise HTTPException(
            status_code=422,
            detail="Reserved quantity cannot exceed available quantity."
        )

    result = analyze_inventory(request)

    reasoning = (
        f"Product: {request.product_name}. "
        f"Warehouse: {request.warehouse_name}. "
        f"Free stock: {result['free_stock']}. "
        f"Status: {result['stock_status']}. "
        f"Recommended order quantity: "
        f"{result['recommended_order_quantity']}."
    )

    activity = AIActivityCreate(
        request_type="Inventory Analysis",
        reference=f"INV-{request.inventory_id}",
        model="Rule-Based Inventory Analysis",
        status="success",
        confidence=None,
        reasoning=reasoning,
        source="SupplySphere AI - Inventory Management"
    )

    create_activity(activity)

    return result