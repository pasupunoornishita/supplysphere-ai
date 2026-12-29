from app.schemas.inventory_schema import InventoryAnalysisRequest

def analyze_inventory(request: InventoryAnalysisRequest):

    free_stock = (
        request.quantity_available
        - request.quantity_reserved
    )

    if free_stock <= 0:
        status = "Out of Stock"

    elif free_stock <= request.reorder_level:
        status = "Low Stock"

    else:
        status = "Healthy"

    target_stock = request.reorder_level * 2

    recommended_order = max(0, target_stock - free_stock)

    if status == "Healthy":
        recommended_order = 0

    return {
        "inventory_id": request.inventory_id,
        "product_id": request.product_id,
        "product_name": request.product_name,
        "warehouse_id": request.warehouse_id,
        "warehouse_name": request.warehouse_name,
        "quantity_available": request.quantity_available,
        "quantity_reserved": request.quantity_reserved,
        "free_stock": free_stock,
        "reorder_level": request.reorder_level,
        "stock_status": status,
        "recommended_order_quantity": recommended_order,
        "analysis_method": "Rule-Based Inventory Analysis"
    }