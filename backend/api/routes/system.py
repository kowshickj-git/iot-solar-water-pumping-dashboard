"""
System API Routes
IEEE Alignment: System Overview, Architecture, Working Principle

Provides:
- System overview data
- Current state
- Architecture description
- Sensor readings
"""

from fastapi import APIRouter, HTTPException
from typing import Dict
import numpy as np

from schemas.system import (
    SystemOverview,
    SystemState,
    SensorData,
    ArchitectureDescription
)

router = APIRouter()


# Simulated sensor data (replace with actual sensor interface)
def get_simulated_sensors() -> Dict:
    """Generate simulated sensor readings for demo."""
    return {
        "turbidity": round(np.random.uniform(20, 80), 1),
        "water_level": round(np.random.uniform(40, 70), 1),
        "voltage": round(np.random.uniform(22, 26), 1),
        "current": round(np.random.uniform(2, 5), 2),
        "temperature": round(np.random.uniform(25, 35), 1),
        "ph": round(np.random.uniform(6.5, 7.5), 2),
        "flow_rate": round(np.random.uniform(15, 35), 1),
        "solar_power": round(np.random.uniform(80, 150), 1),
        "solar_efficiency": round(np.random.uniform(15, 20), 1),
        "pump_power": round(np.random.uniform(30, 80), 1)
    }


@router.get("/overview", response_model=SystemOverview)
async def get_system_overview():
    """
    Get system overview.
    
    IEEE mapping: Abstract + Introduction
    Dashboard page: Landing / Project Overview
    """
    return SystemOverview(
        title="IoT Driven Solar Water Pumping System",
        subtitle="Effective Wastewater Treatment and Management",
        problem="Low wastewater treatment efficiency under fixed-parameter MBR operation",
        solution="ML + GA-PSO optimized adaptive control with solar power integration",
        outcome="Improved treatment efficiency, reduced energy consumption, autonomous operation",
        novelty=[
            "Solar-powered autonomous operation",
            "ML-based predictive control",
            "GA-PSO hybrid optimization",
            "Real-time IoT monitoring",
            "Digital twin visualization"
        ]
    )


@router.get("/state", response_model=SystemState)
async def get_system_state():
    """
    Get current system state.
    
    IEEE mapping: Working Principle - Current State
    Dashboard page: Real-time monitoring
    """
    sensors = get_simulated_sensors()
    
    return SystemState(
        status="OPERATIONAL",
        mode="OPTIMIZED",
        uptime_hours=round(np.random.uniform(100, 500), 1),
        sensors=sensors,
        alerts=[],
        last_optimization="2026-01-01T10:30:00Z"
    )


@router.get("/sensors", response_model=SensorData)
async def get_sensor_data():
    """
    Get current sensor readings.
    
    IEEE mapping: Hardware Description - Sensing Units
    Dashboard page: Sensor panel
    """
    sensors = get_simulated_sensors()
    
    return SensorData(
        timestamp="2026-01-01T12:00:00Z",
        readings=sensors,
        quality={
            "turbidity": "GOOD",
            "water_level": "GOOD",
            "voltage": "GOOD",
            "current": "GOOD"
        }
    )


@router.get("/architecture")
async def get_architecture():
    """
    Get system architecture description.
    
    IEEE mapping: Proposed Method - System Architecture
    Dashboard page: Architecture page
    """
    return ArchitectureDescription(
        components=[
            {
                "id": "solar_panel",
                "name": "Solar Panel Array",
                "type": "POWER_SOURCE",
                "description": "Photovoltaic panels for renewable energy generation",
                "specifications": {
                    "capacity": "200W",
                    "voltage": "24V",
                    "efficiency": "18-20%"
                }
            },
            {
                "id": "charge_controller",
                "name": "MPPT Charge Controller",
                "type": "POWER_MANAGEMENT",
                "description": "Maximum Power Point Tracking for optimal solar harvest",
                "specifications": {
                    "type": "MPPT",
                    "efficiency": "95%"
                }
            },
            {
                "id": "pump_motor",
                "name": "DC Water Pump",
                "type": "ACTUATOR",
                "description": "Variable speed DC pump for water circulation",
                "specifications": {
                    "power": "100W",
                    "flow_rate": "50 L/min max",
                    "head": "10m"
                }
            },
            {
                "id": "mbr_tank",
                "name": "MBR Treatment Tank",
                "type": "TREATMENT_UNIT",
                "description": "Membrane Bioreactor for wastewater treatment",
                "specifications": {
                    "capacity": "500L",
                    "membrane_type": "Hollow fiber",
                    "pore_size": "0.1 micron"
                }
            },
            {
                "id": "sensor_array",
                "name": "IoT Sensor Network",
                "type": "SENSING",
                "description": "Multi-parameter sensor array for real-time monitoring",
                "sensors": [
                    "Turbidity sensor",
                    "Water level sensor",
                    "Voltage/Current sensor",
                    "pH sensor",
                    "Flow meter"
                ]
            },
            {
                "id": "controller",
                "name": "Intelligence Controller",
                "type": "PROCESSING",
                "description": "ML + GA-PSO optimization engine",
                "specifications": {
                    "platform": "Python/FastAPI",
                    "algorithms": ["ML Prediction", "GA", "PSO"]
                }
            }
        ],
        connections=[
            {"from": "solar_panel", "to": "charge_controller", "type": "POWER"},
            {"from": "charge_controller", "to": "pump_motor", "type": "POWER"},
            {"from": "pump_motor", "to": "mbr_tank", "type": "FLOW"},
            {"from": "sensor_array", "to": "controller", "type": "DATA"},
            {"from": "controller", "to": "pump_motor", "type": "CONTROL"}
        ]
    )


@router.get("/methodology")
async def get_methodology():
    """
    Get system methodology / working principle.
    
    IEEE mapping: Working Principle
    Dashboard page: Methodology page
    """
    return {
        "title": "System Working Principle",
        "steps": [
            {
                "step": 1,
                "name": "Data Acquisition",
                "description": "Sensors collect real-time water quality and system parameters",
                "ieee_section": "Working - Sensing"
            },
            {
                "step": 2,
                "name": "Signal Preprocessing",
                "description": "Noise filtering, normalization, and feature extraction",
                "ieee_section": "Working - Signal Conditioning"
            },
            {
                "step": 3,
                "name": "ML Prediction",
                "description": "Predict short-term turbidity and energy demand",
                "ieee_section": "Proposed Method - ML Layer"
            },
            {
                "step": 4,
                "name": "GA Optimization",
                "description": "Explore solution space for optimal control parameters",
                "ieee_section": "Proposed Method - GA"
            },
            {
                "step": 5,
                "name": "PSO Refinement",
                "description": "Fine-tune parameters for stable convergence",
                "ieee_section": "Proposed Method - PSO"
            },
            {
                "step": 6,
                "name": "Control Decision",
                "description": "Generate pump speed, aeration, and flow control signals",
                "ieee_section": "Working - Control Logic"
            },
            {
                "step": 7,
                "name": "Actuation",
                "description": "Execute control commands on pump and aeration system",
                "ieee_section": "Working - Actuation"
            },
            {
                "step": 8,
                "name": "Feedback Loop",
                "description": "Continuous monitoring and closed-loop adaptation",
                "ieee_section": "Working - Closed Loop"
            }
        ],
        "control_equation": "u(t) = K_p * e(t) + K_i * ∫e(t)dt + K_opt * Δ_GA-PSO",
        "closed_loop": True
    }
