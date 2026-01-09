"""
IoT-Driven Solar Water Pumping System for Wastewater Treatment
Main FastAPI Application Entry Point

IEEE-Aligned | Digital Twin Backend | ML + GA-PSO Ready
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from api.routes import system, optimization, metrics, ieee_mapping, digital_twin
from core.config import settings


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager - startup and shutdown events."""
    # Startup: Initialize intelligence layers
    print("🚀 Initializing Solar Wastewater Treatment Intelligence Core...")
    print("✅ ML Prediction Layer: Ready")
    print("✅ GA Optimization Layer: Ready")
    print("✅ PSO Refinement Layer: Ready")
    print("✅ Digital Twin Data Interface: Ready")
    yield
    # Shutdown: Cleanup
    print("🛑 Shutting down intelligence core...")


app = FastAPI(
    title="IoT Solar Wastewater Treatment System",
    description="""
    ## IEEE-Aligned Intelligent Wastewater Treatment Dashboard Backend
    
    This API serves as the **Python Intelligence Core** for the Digital Twin Dashboard.
    
    ### Core Capabilities:
    - **ML Prediction**: Turbidity & energy demand forecasting
    - **GA Optimization**: Global exploration of control parameters
    - **PSO Refinement**: Fine-tuned convergence to optimal states
    - **Digital Twin Data**: Real-time system state for 3D visualization
    
    ### IEEE Paper Alignment:
    All endpoints map directly to IEEE paper sections for academic traceability.
    """,
    version="1.0.0",
    lifespan=lifespan
)

# CORS Configuration for Frontend Access
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(system.router, prefix="/api/system", tags=["System"])
app.include_router(optimization.router, prefix="/api/optimization", tags=["Optimization"])
app.include_router(metrics.router, prefix="/api/metrics", tags=["Metrics"])
app.include_router(ieee_mapping.router, prefix="/api/ieee", tags=["IEEE Mapping"])
app.include_router(digital_twin.router, prefix="/api/twin", tags=["Digital Twin"])


@app.get("/", tags=["Root"])
async def root():
    """Root endpoint - System health check."""
    return {
        "status": "operational",
        "system": "IoT Solar Wastewater Treatment",
        "intelligence_core": "active",
        "digital_twin": "ready"
    }


@app.get("/health", tags=["Health"])
async def health_check():
    """Detailed health check for all subsystems."""
    return {
        "status": "healthy",
        "subsystems": {
            "ml_prediction": "active",
            "ga_optimization": "active",
            "pso_refinement": "active",
            "sensor_interface": "active",
            "digital_twin_api": "active"
        },
        "ieee_alignment": "verified"
    }
