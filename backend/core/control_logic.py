"""
Control Decision Layer
IEEE Alignment: Working Principle - Control Logic & Actuation

Responsible for:
- Converting optimized parameters to control actions
- Enforcing safety constraints
- Managing pump ON/OFF states
"""

import numpy as np
from typing import Dict, Optional, Tuple
from dataclasses import dataclass
from enum import Enum
from core.config import settings


class PumpState(str, Enum):
    """Pump operational states."""
    OFF = "OFF"
    ON = "ON"
    STANDBY = "STANDBY"
    ERROR = "ERROR"


class ControlMode(str, Enum):
    """System control modes."""
    MANUAL = "MANUAL"
    AUTOMATIC = "AUTOMATIC"
    OPTIMIZED = "OPTIMIZED"
    SAFETY = "SAFETY"


@dataclass
class ControlDecision:
    """Control layer output structure."""
    pump_state: PumpState
    pump_speed: float  # 0-100%
    aeration_level: float  # 0-100%
    flow_rate: float  # L/min
    mode: ControlMode
    safety_override: bool
    confidence: float


class ControlDecisionLayer:
    """
    Control Decision Engine
    
    Purpose (IEEE-aligned):
    - Converts optimization results into actuation commands
    - Implements safety constraints from the paper
    - Maps to the control equation in Working Principle
    
    Visualization mapping:
    - Pump speed change
    - Glow intensity
    - Color clarity improvement in tank
    - Directional smooth flow animation
    """
    
    def __init__(self):
        # Thresholds from IEEE paper
        self.turbidity_high = settings.TURBIDITY_THRESHOLD_HIGH
        self.turbidity_low = settings.TURBIDITY_THRESHOLD_LOW
        self.water_level_min = settings.WATER_LEVEL_MIN
        self.water_level_max = settings.WATER_LEVEL_MAX
        
        # Current state tracking
        self.current_mode = ControlMode.AUTOMATIC
        self.last_decision: Optional[ControlDecision] = None
        
    def check_safety_constraints(self, sensor_data: Dict) -> Tuple[bool, str]:
        """
        Verify safety constraints before any control action.
        
        IEEE alignment: Safety protocols from Working Principle
        """
        water_level = sensor_data.get("water_level", 50)
        voltage = sensor_data.get("voltage", 24)
        
        # Dry-run protection
        if water_level < self.water_level_min:
            return False, "SAFETY: Water level below minimum - pump disabled"
            
        # Overflow protection
        if water_level > self.water_level_max:
            return False, "SAFETY: Water level at maximum - pump disabled"
            
        # Power protection
        if voltage < 18 or voltage > 30:
            return False, "SAFETY: Voltage out of range - system standby"
            
        return True, "OK"
    
    def compute_decision(
        self,
        sensor_data: Dict,
        optimized_params: Optional[np.ndarray] = None
    ) -> ControlDecision:
        """
        Generate control decision based on current state and optimization.
        
        This implements the control equation from the IEEE paper.
        
        Args:
            sensor_data: Current sensor readings
            optimized_params: [aeration, pump_duration, flow_rate] from GA-PSO
            
        Returns:
            ControlDecision with all actuation parameters
        """
        # Safety check first
        safe, safety_msg = self.check_safety_constraints(sensor_data)
        
        if not safe:
            return ControlDecision(
                pump_state=PumpState.OFF,
                pump_speed=0.0,
                aeration_level=0.0,
                flow_rate=0.0,
                mode=ControlMode.SAFETY,
                safety_override=True,
                confidence=1.0
            )
            
        # Extract sensor values
        turbidity = sensor_data.get("turbidity", 50)
        water_level = sensor_data.get("water_level", 50)
        
        # Decision logic based on optimization or rule-based
        if optimized_params is not None:
            # Use optimized parameters
            aeration, pump_duration, flow_rate = optimized_params
            
            # Determine pump state
            if turbidity > self.turbidity_high:
                pump_state = PumpState.ON
                pump_speed = min(100, aeration * 1.2)  # Boost for high turbidity
            elif turbidity < self.turbidity_low:
                pump_state = PumpState.STANDBY
                pump_speed = aeration * 0.5  # Energy saving mode
            else:
                pump_state = PumpState.ON
                pump_speed = aeration
                
            mode = ControlMode.OPTIMIZED
            confidence = 0.9
            
        else:
            # Rule-based fallback
            if turbidity > self.turbidity_high:
                pump_state = PumpState.ON
                pump_speed = 80.0
                aeration = 70.0
                flow_rate = 30.0
            elif turbidity < self.turbidity_low:
                pump_state = PumpState.STANDBY
                pump_speed = 30.0
                aeration = 30.0
                flow_rate = 15.0
            else:
                pump_state = PumpState.ON
                pump_speed = 50.0
                aeration = 50.0
                flow_rate = 25.0
                
            mode = ControlMode.AUTOMATIC
            confidence = 0.7
            
        decision = ControlDecision(
            pump_state=pump_state,
            pump_speed=round(pump_speed, 1),
            aeration_level=round(aeration, 1),
            flow_rate=round(flow_rate, 1),
            mode=mode,
            safety_override=False,
            confidence=confidence
        )
        
        self.last_decision = decision
        return decision
    
    def get_control_state(self) -> Dict:
        """
        Return current control state for digital twin.
        
        Used by 3D UI to visualize control decisions.
        """
        if self.last_decision is None:
            return {
                "pump_state": PumpState.OFF.value,
                "pump_speed": 0,
                "aeration": 0,
                "flow_rate": 0,
                "mode": ControlMode.AUTOMATIC.value
            }
            
        return {
            "pump_state": self.last_decision.pump_state.value,
            "pump_speed": self.last_decision.pump_speed,
            "aeration": self.last_decision.aeration_level,
            "flow_rate": self.last_decision.flow_rate,
            "mode": self.last_decision.mode.value,
            "confidence": self.last_decision.confidence
        }
