from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .modules.vendors.router import router as vendor_router
from .modules.inventory.router import router as inventory_router
from .modules.stock.router import router as stock_router
from .modules.sales.router import router as sales_router
from .modules.returns.router import router as returns_router
from .modules.reports.router import router as reports_router
from .modules.dashboard.router import router as dashboard_router

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="MindWhile ERP - Book Sales API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers with /api/v1 prefix
api_v1_prefix = "/api/v1"
app.include_router(vendor_router, prefix=f"{api_v1_prefix}/vendors", tags=["Vendors"])
app.include_router(inventory_router, prefix=f"{api_v1_prefix}/inventory", tags=["Inventory"])
app.include_router(stock_router, prefix=f"{api_v1_prefix}/stock", tags=["Stock In"])
app.include_router(sales_router, prefix=f"{api_v1_prefix}/sales", tags=["Sales"])
app.include_router(returns_router, prefix=f"{api_v1_prefix}/returns", tags=["Returns"])
app.include_router(reports_router, prefix=f"{api_v1_prefix}/reports", tags=["Reports"])
app.include_router(dashboard_router, prefix=f"{api_v1_prefix}/dashboard", tags=["Dashboard"])

@app.get("/")
async def root():
    return {"message": "Welcome to MindWhile ERP - Book Sales API"}
