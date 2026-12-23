from fastapi import APIRouter

from app.schemas.vendor_performance_schema import (
    VendorPerformanceRequest
)

from app.services.vendor_performance_service import (
    analyze_vendor_performance
)

from app.schemas.activity_schema import AIActivityCreate

from app.services.activity_service import create_activity


router = APIRouter(
    prefix="/api/ai",
    tags=["Vendor Performance Analysis"]
)


@router.post("/vendor-performance")
def analyze_vendor(
    request: VendorPerformanceRequest
):

    result = analyze_vendor_performance(request)

    reasoning = (
        f"Vendor: {request.vendor_name}. "
        f"RFQs participated: "
        f"{result['total_rfqs_participated']}. "
        f"Contracts awarded: "
        f"{result['total_contracts_awarded']}. "
        f"Award rate: {result['award_rate']}%."
    )

    activity = AIActivityCreate(
        request_type="Vendor Performance Analysis",
        reference=f"VENDOR-{request.vendor_id}",
        model="Historical Vendor Analytics",
        status="success",
        confidence=None,
        reasoning=reasoning,
        source="SupplySphere AI - Vendor Performance"
    )

    create_activity(activity)

    return result