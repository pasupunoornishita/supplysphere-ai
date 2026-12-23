from app.schemas.quotation_schema import QuotationAnalysisRequest


def analyze_quotations(request: QuotationAnalysisRequest):

    results = []

    for quotation in request.quotations:

        amount = quotation.quoted_amount
        budget = request.budget

        savings = budget - amount

        savings_percentage = (savings / budget) * 100

        results.append({
            "vendor_id": quotation.vendor_id,
            "vendor_name": quotation.vendor_name,
            "quotation_id": quotation.quotation_id,
            "quoted_amount": amount,
            "savings": round(savings, 2),
            "savings_percentage": round(savings_percentage, 2),
            "within_budget": amount <= budget,
            "score": round(min(100, budget / amount * 100), 2)
        })

    results.sort(
        key=lambda x: x["quoted_amount"]
    )

    eligible = [
        item for item in results
        if item["within_budget"]
    ]

    recommended = eligible[0] if eligible else None

    return {
        "rfq_id": request.rfq_id,
        "rfq_number": request.rfq_number,
        "budget": request.budget,
        "recommended_vendor": recommended,
        "rankings": results
    }