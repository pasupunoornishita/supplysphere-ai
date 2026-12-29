from pathlib import Path
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import initialize_database
from app.routers.activity_router import router as activity_router
from app.services.activity_service import get_all_activities
from app.routers.quotation_analysis_router import router as quotation_analysis_router
from app.services.quotation_analysis_service import analyze_quotations
from app.routers.vendor_performance_router import router as vendor_performance_router
from app.services.vendor_performance_service import analyze_vendor_performance
from app.routers.inventory_analysis_router import router as inventory_analysis_router
from app.services.inventory_analysis_service import analyze_inventory

app = FastAPI(
    title="SupplySphere Python API",
    version="1.0.0",
    description="Python backend for SupplySphere AI"
)

initialize_database()

app.include_router(activity_router)
app.include_router(quotation_analysis_router)
app.include_router(vendor_performance_router)
app.include_router(inventory_analysis_router)

BASE_DIR = Path(__file__).resolve().parent.parent

app.mount(
    "/static",
    StaticFiles(directory=str(BASE_DIR / "static")),
    name="static"
)

templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"]
)

@app.get("/")
def home():
    return {
        "application": "SupplySphere AI",
        "backend": "Python FastAPI",
        "status": "Running"
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "supplysphere-python-api"
    }

@app.get("/api/dashboard")
def get_dashboard(
    sort_by: str = "created_at",
    order: str = "desc",
    status: str = "All",
    limit: int = 20,
    offset: int = 0
):

    activities = get_all_activities()

    total = len(activities)

    successful = sum(
        1
        for activity in activities
        if activity["status"].lower() in ("success", "successful")
    )

    last_updated = (
        max(
            activity["created_at"]
            for activity in activities
        )
        if activities else None
    )

    if status != "All":
        activities = [
            activity
            for activity in activities
            if activity["status"].lower() == status.lower()
        ]

    allowed_sort_fields = {
        "id",
        "request_type",
        "reference",
        "model",
        "status",
        "confidence",
        "source",
        "created_at"
    }

    if sort_by not in allowed_sort_fields:
        sort_by = "created_at"

    activities.sort(
        key=lambda item: (
            item[sort_by] is None,
            str(item[sort_by]).lower()
            if item[sort_by] is not None else ""
        ),
        reverse=(order.lower() == "desc")
    )

    total_filtered = len(activities)

    limit = max(1, min(limit, 100))
    offset = max(0, offset)

    paginated = activities[offset:offset + limit]

    return {
        "total_filtered": total_filtered,
        "summary": {
            "total": total,
            "successful": successful,
            "last_updated": last_updated
        },
        "mode": "development",
        "items": paginated
    }

@app.get("/dashboard", response_class=HTMLResponse)
async def dashboard(request: Request):
    return templates.TemplateResponse(request=request, name="dashboard.html")