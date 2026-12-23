from app.schemas.vendor_performance_schema import (
    VendorPerformanceRequest
)


def analyze_vendor_performance(
    request: VendorPerformanceRequest
):

    total_quotations = request.total_quotations

    total_rfqs = request.total_rfqs_participated

    total_awards = request.total_contracts_awarded

    if total_quotations > 0:

        average_quotation = (
            request.total_quotation_amount
            / total_quotations
        )

    else:

        average_quotation = 0

    if total_rfqs > 0:

        award_rate = (
            total_awards / total_rfqs
        ) * 100

    else:

        award_rate = 0

    return {
        "vendor_id": request.vendor_id,
        "vendor_name": request.vendor_name,

        "total_quotations": total_quotations,

        "total_rfqs_participated": total_rfqs,

        "total_contracts_awarded": total_awards,

        "total_purchase_orders":
            request.total_purchase_orders,

        "average_quotation_amount": round(
            average_quotation, 2
        ),

        "award_rate": round(
            award_rate, 2
        )
    }