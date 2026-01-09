"""
Digital Twin State Manager
IEEE Alignment: System Architecture - State Representation

Responsible for:
- Aggregating all system states
- Providing 3D visualization data
- Real-time state updates for frontend
"""

import numpy as np
from typing import Dict, List, Optional
from dataclasses import dataclass, asdict
from datetime import datetime
from enum import Enum


class SystemHealth(str, Enum):
    """Overall system health status."""
    OPTIMAL = "OPTIMAL"
    NORMAL = "NORMAL"
    WARNING = "WARNING"
    CRITICAL = "CRITICAL"


@dataclass
class SolarPanelState:
    """3D Solar panel visualization state."""
    power_output: float  # W
    efficiency: float  # %
    angle: float  # degrees
    irradiance: float  # W/m²
    temperature: float  # °C


@dataclass
class PumpState:
    """3D Pump visualization state."""
    is_running: bool
    speed: float  # RPM normalized 0-1
    power_consumption: float  # W
    flow_rate: float  # L/min
    vibration: float  # normalized 0-1


@dataclass
class MBRTankState:
    """3D MBR Tank visualization state."""
    water_level: float  # normalized 0-1
    turbidity: float  # NTU
    turbidity_color: List[float]  # RGB for visualization
    aeration_intensity: float  # normalized 0-1
    membrane_status: str  # "CLEAN", "FOULING", "CLEANING"


@dataclass
class FlowPathState:
    """3D Flow path animation state."""
    inlet_flow: float  # normalized 0-1
    outlet_flow: float  # normalized 0-1
    recirculation: float  # normalized 0-1
    direction: str  # "NORMAL", "REVERSE", "STOPPED"


@dataclass
class DigitalTwinSnapshot:
    """Complete system state for 3D visualization."""
    timestamp: str
    solar_panel: SolarPanelState
    pump: PumpState
    mbr_tank: MBRTankState
    flow_path: FlowPathState
    system_health: SystemHealth
    optimization_active: bool
    current_mode: str


class DigitalTwinState:
    """
    Digital Twin State Manager
    
    Purpose (IEEE-aligned):
    - Central state aggregation for 3D visualization
    - Converts numerical data to visual parameters
    - Maintains system coherence
    
    Visualization mapping:
    - Solar panel → power/efficiency glow
    - Pump → rotation animation speed
    - MBR tank → water color/level
    - Flow paths → particle animation speed
    """
    
    def __init__(self):
        self.current_state: Optional[DigitalTwinSnapshot] = None
        self.state_history: List[DigitalTwinSnapshot] = []
        self.max_history = 100
        
    def turbidity_to_color(self, turbidity: float) -> List[float]:
        """
        Convert turbidity value to RGB color for visualization.
        
        Low turbidity → Clear blue (good)
        High turbidity → Murky brown (bad)
        """
        # Normalize turbidity (0-200 NTU)
        t = np.clip(turbidity / 200, 0, 1)
        
        # Color gradient: clear blue → murky brown
        r = 0.2 + t * 0.5  # Increases with turbidity
        g = 0.6 - t * 0.4  # Decreases with turbidity
        b = 0.9 - t * 0.6  # Decreases with turbidity
        
        return [round(r, 2), round(g, 2), round(b, 2)]
    
    def compute_system_health(
        self,
        sensor_data: Dict,
        optimization_fitness: float
    ) -> SystemHealth:
        """
        Determine overall system health status.
        """
        turbidity = sensor_data.get("turbidity", 50)
        water_level = sensor_data.get("water_level", 50)
        voltage = sensor_data.get("voltage", 24)
        
        issues = 0
        
        if turbidity > 100:
            issues += 2
        elif turbidity > 50:
            issues += 1
            
        if water_level < 30 or water_level > 80:
            issues += 1
            
        if voltage < 20 or voltage > 28:
            issues += 1
            
        if optimization_fitness < 0.5:
            issues += 1
            
        if issues == 0:
            return SystemHealth.OPTIMAL
        elif issues <= 2:
            return SystemHealth.NORMAL
        elif issues <= 4:
            return SystemHealth.WARNING
        else:
            return SystemHealth.CRITICAL
    
    def update(
        self,
        sensor_data: Dict,
        control_state: Dict,
        optimization_state: Optional[Dict] = None
    ) -> DigitalTwinSnapshot:
        """
        Update digital twin state from all system layers.
        
        Args:
            sensor_data: Current sensor readings
            control_state: Current control decisions
            optimization_state: GA-PSO optimization results
            
        Returns:
            Complete DigitalTwinSnapshot for frontend
        """
        # Solar Panel State
        solar_panel = SolarPanelState(
            power_output=sensor_data.get("solar_power", 100),
            efficiency=sensor_data.get("solar_efficiency", 18),
            angle=sensor_data.get("panel_angle", 30),
            irradiance=sensor_data.get("irradiance", 800),
            temperature=sensor_data.get("panel_temp", 35)
        )
        
        # Pump State
        pump = PumpState(
            is_running=control_state.get("pump_state") == "ON",
            speed=control_state.get("pump_speed", 0) / 100,
            power_consumption=sensor_data.get("pump_power", 50),
            flow_rate=control_state.get("flow_rate", 0),
            vibration=np.random.uniform(0.1, 0.3) if control_state.get("pump_state") == "ON" else 0
        )
        
        # MBR Tank State
        turbidity = sensor_data.get("turbidity", 50)
        mbr_tank = MBRTankState(
            water_level=sensor_data.get("water_level", 50) / 100,
            turbidity=turbidity,
            turbidity_color=self.turbidity_to_color(turbidity),
            aeration_intensity=control_state.get("aeration", 50) / 100,
            membrane_status="CLEAN" if turbidity < 30 else "FOULING" if turbidity < 80 else "CLEANING"
        )
        
        # Flow Path State
        flow_path = FlowPathState(
            inlet_flow=0.7 if pump.is_running else 0.1,
            outlet_flow=0.6 if pump.is_running else 0.05,
            recirculation=0.3 if mbr_tank.aeration_intensity > 0.5 else 0.1,
            direction="NORMAL" if pump.is_running else "STOPPED"
        )
        
        # Compute health
        opt_fitness = optimization_state.get("fitness", 0.5) if optimization_state else 0.5
        health = self.compute_system_health(sensor_data, opt_fitness)
        
        # Create snapshot
        snapshot = DigitalTwinSnapshot(
            timestamp=datetime.now().isoformat(),
            solar_panel=solar_panel,
            pump=pump,
            mbr_tank=mbr_tank,
            flow_path=flow_path,
            system_health=health,
            optimization_active=optimization_state is not None,
            current_mode=control_state.get("mode", "AUTOMATIC")
        )
        
        # Update current and history
        self.current_state = snapshot
        self.state_history.append(snapshot)
        
        if len(self.state_history) > self.max_history:
            self.state_history.pop(0)
            
        return snapshot
    
    def get_current_state(self) -> Dict:
        """
        Return current state as JSON-serializable dict.
        """
        if self.current_state is None:
            return {"error": "No state available"}
            
        return {
            "timestamp": self.current_state.timestamp,
            "solar_panel": asdict(self.current_state.solar_panel),
            "pump": asdict(self.current_state.pump),
            "mbr_tank": asdict(self.current_state.mbr_tank),
            "flow_path": asdict(self.current_state.flow_path),
            "system_health": self.current_state.system_health.value,
            "optimization_active": self.current_state.optimization_active,
            "current_mode": self.current_state.current_mode
        }
    
    def get_visualization_params(self) -> Dict:
        """
        Return parameters specifically for 3D rendering.
        
        Optimized for Three.js / WebGL consumption.
        """
        if self.current_state is None:
            return {}
            
        return {
            "solar": {
                "glow_intensity": self.current_state.solar_panel.efficiency / 100,
                "rotation": 0  # Static for now
            },
            "pump": {
                "rotation_speed": self.current_state.pump.speed,
                "glow_color": [0, 1, 0] if self.current_state.pump.is_running else [1, 0, 0]
            },
            "tank": {
                "water_height": self.current_state.mbr_tank.water_level,
                "water_color": self.current_state.mbr_tank.turbidity_color,
                "bubble_intensity": self.current_state.mbr_tank.aeration_intensity
            },
            "flow": {
                "particle_speed": self.current_state.flow_path.inlet_flow,
                "direction": 1 if self.current_state.flow_path.direction == "NORMAL" else 0
            }
        }
