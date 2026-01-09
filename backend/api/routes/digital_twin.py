"""
Digital Twin API Routes
IEEE Alignment: System Architecture - 3D Visualization Interface

Provides:
- Real-time digital twin state
- 3D visualization parameters
- Component states for rendering
"""

from fastapi import APIRouter
from typing import Dict
import numpy as np

from core.digital_twin_state import DigitalTwinState
from core.control_logic import ControlDecisionLayer

router = APIRouter()

# Initialize state managers
twin_state = DigitalTwinState()
control_layer = ControlDecisionLayer()


def get_simulated_sensors() -> Dict:
    """Generate simulated sensor readings."""
    return {
        "turbidity": round(np.random.uniform(20, 80), 1),
        "water_level": round(np.random.uniform(40, 70), 1),
        "voltage": round(np.random.uniform(22, 26), 1),
        "current": round(np.random.uniform(2, 5), 2),
        "solar_power": round(np.random.uniform(80, 150), 1),
        "solar_efficiency": round(np.random.uniform(15, 20), 1),
        "pump_power": round(np.random.uniform(30, 80), 1),
        "panel_temp": round(np.random.uniform(30, 45), 1),
        "irradiance": round(np.random.uniform(600, 1000), 0)
    }


@router.get("/state")
async def get_digital_twin_state():
    """
    Get complete digital twin state for 3D rendering.
    
    IEEE mapping: System Architecture - Visual Representation
    Dashboard page: Main 3D Digital Twin view
    """
    sensors = get_simulated_sensors()
    control = control_layer.compute_decision(sensors)
    
    control_state = {
        "pump_state": control.pump_state.value,
        "pump_speed": control.pump_speed,
        "aeration": control.aeration_level,
        "flow_rate": control.flow_rate,
        "mode": control.mode.value
    }
    
    snapshot = twin_state.update(sensors, control_state)
    
    return twin_state.get_current_state()


@router.get("/visualization")
async def get_visualization_params():
    """
    Get optimized parameters for Three.js / WebGL rendering.
    
    Dashboard page: 3D scene update
    """
    # Ensure state is updated
    sensors = get_simulated_sensors()
    control = control_layer.compute_decision(sensors)
    
    control_state = {
        "pump_state": control.pump_state.value,
        "pump_speed": control.pump_speed,
        "aeration": control.aeration_level,
        "flow_rate": control.flow_rate,
        "mode": control.mode.value
    }
    
    twin_state.update(sensors, control_state)
    
    return twin_state.get_visualization_params()


@router.get("/components/solar")
async def get_solar_panel_state():
    """
    Get solar panel 3D state.
    
    Visualization:
    - Power output → glow intensity
    - Efficiency → panel brightness
    - Irradiance → ambient light
    """
    sensors = get_simulated_sensors()
    
    return {
        "component": "solar_panel",
        "state": {
            "power_output": sensors.get("solar_power", 100),
            "efficiency": sensors.get("solar_efficiency", 18),
            "temperature": sensors.get("panel_temp", 35),
            "irradiance": sensors.get("irradiance", 800)
        },
        "visualization": {
            "glow_intensity": sensors.get("solar_power", 100) / 200,
            "panel_color": [0.1, 0.2, 0.8],  # Deep blue
            "energy_particles": True
        }
    }


@router.get("/components/pump")
async def get_pump_state():
    """
    Get pump 3D state.
    
    Visualization:
    - Running → rotation animation
    - Speed → rotation rate
    - Power → glow intensity
    """
    sensors = get_simulated_sensors()
    control = control_layer.compute_decision(sensors)
    
    return {
        "component": "pump_motor",
        "state": {
            "is_running": control.pump_state.value == "ON",
            "speed_percent": control.pump_speed,
            "power_consumption": sensors.get("pump_power", 50),
            "flow_rate": control.flow_rate
        },
        "visualization": {
            "rotation_speed": control.pump_speed / 100,
            "glow_color": [0, 1, 0] if control.pump_state.value == "ON" else [1, 0, 0],
            "vibration_amplitude": 0.02 if control.pump_state.value == "ON" else 0
        }
    }


@router.get("/components/tank")
async def get_mbr_tank_state():
    """
    Get MBR tank 3D state.
    
    Visualization:
    - Turbidity → water color (clear blue to murky brown)
    - Water level → fill height
    - Aeration → bubble particles
    """
    sensors = get_simulated_sensors()
    control = control_layer.compute_decision(sensors)
    
    turbidity = sensors.get("turbidity", 50)
    water_level = sensors.get("water_level", 50)
    
    # Turbidity to color mapping
    t = np.clip(turbidity / 200, 0, 1)
    water_color = [0.2 + t * 0.5, 0.6 - t * 0.4, 0.9 - t * 0.6]
    
    return {
        "component": "mbr_tank",
        "state": {
            "turbidity_ntu": turbidity,
            "water_level_percent": water_level,
            "aeration_intensity": control.aeration_level,
            "membrane_status": "CLEAN" if turbidity < 30 else "FOULING"
        },
        "visualization": {
            "water_height": water_level / 100,
            "water_color": water_color,
            "water_opacity": 0.7 - t * 0.3,
            "bubble_count": int(control.aeration_level * 0.5),
            "bubble_speed": control.aeration_level / 100
        }
    }


@router.get("/components/flow")
async def get_flow_path_state():
    """
    Get flow path 3D state.
    
    Visualization:
    - Flow rate → particle speed
    - Direction → particle direction
    - Active flow → particle visibility
    """
    sensors = get_simulated_sensors()
    control = control_layer.compute_decision(sensors)
    
    is_flowing = control.pump_state.value == "ON"
    
    return {
        "component": "flow_paths",
        "state": {
            "inlet_active": is_flowing,
            "outlet_active": is_flowing,
            "recirculation_active": control.aeration_level > 30,
            "flow_rate_lpm": control.flow_rate
        },
        "visualization": {
            "particle_speed": control.flow_rate / 50 if is_flowing else 0,
            "particle_density": 0.7 if is_flowing else 0.1,
            "particle_color": [0.3, 0.7, 1.0],
            "flow_direction": 1 if is_flowing else 0,
            "glow_trail": is_flowing
        }
    }


@router.get("/scene-config")
async def get_scene_configuration():
    """
    Get 3D scene configuration for initial setup.
    
    Dashboard page: 3D scene initialization
    """
    return {
        "camera": {
            "position": [10, 8, 10],
            "target": [0, 0, 0],
            "fov": 60
        },
        "lighting": {
            "ambient": {"color": "#1a1a2e", "intensity": 0.3},
            "directional": {"color": "#ffffff", "intensity": 0.8, "position": [5, 10, 5]},
            "point_lights": [
                {"color": "#00ff88", "intensity": 0.5, "position": [2, 3, 0]},
                {"color": "#0088ff", "intensity": 0.5, "position": [-2, 3, 0]}
            ]
        },
        "environment": {
            "background": "#0a0a1a",
            "fog": {"color": "#0a0a1a", "near": 20, "far": 50}
        },
        "grid": {
            "visible": True,
            "color": "#1a1a3e",
            "size": 20
        },
        "post_processing": {
            "bloom": True,
            "bloom_intensity": 0.5,
            "antialiasing": True
        }
    }
