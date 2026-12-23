from fastapi import APIRouter

from app.schemas.quotation_schema import (
    QuotationAnalysisRequest
)

from app.services.quotation_analysis_service import (
    analyze_quotations
)

from app.schemas.activity_schema import AIActivityCreate

from app.services.activity_service import (
    create_activity
)


router = APIRouter(
    prefix="/api/ai",
    tags=["AI Quotation Analysis"]
)


@router.post("/analyze-quotations")
def analyze_vendor_quotations(
    request: QuotationAnalysisRequest
):

    result = analyze_quotations(request)

    recommended = result["recommended_vendor"]

    if recommended:

        reasoning = (
            f"Recommended vendor: "
            f"{recommended['vendor_name']}. "
            f"Quotation amount: "
            f"{recommended['quoted_amount']}. "
            f"Ranking score: "
            f"{recommended['score']}."
        )

    else:

        reasoning = (
            "No quotation is within the RFQ budget."
        )

    activity = AIActivityCreate(
        request_type="Quotation Analysis",
        reference=request.rfq_number,
        model="Rule-Based Vendor Scoring",
        status="success",
        confidence=None,
        reasoning=reasoning,
        source="SupplySphere AI - RFQ Analysis"
    )

    create_activity(activity)

    return result