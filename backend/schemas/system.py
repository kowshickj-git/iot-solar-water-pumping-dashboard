"""
System Schemas
Data models for system-related API endpoints.
"""

from pydantic import BaseModel
from typing import Dict, List, Optional, Any


class SystemOverview(BaseModel):
    """Project overview response model."""
    title: str
    subtitle: str
    problem: str
    solution: str
    outcome: str
    novelty: List[str]


class SystemState(BaseModel):
    """Current system state response model."""
    status: str
    mode: str
    uptime_hours: float
    sensors: Dict[str, float]
    alerts: List[str]
    last_optimization: str


class SensorData(BaseModel):
    """Sensor readings response model."""
    timestamp: str
    readings: Dict[str, float]
    quality: Dict[str, str]


class ComponentSpec(BaseModel):
    """Component specification model."""
    id: str
    name: str
    type: str
    description: str
    specifications: Optional[Dict[str, Any]] = None
    sensors: Optional[List[str]] = None


class Connection(BaseModel):
    """Architecture connection model."""
    from_: str = None
    to: str
    type: str
    
    class Config:
        populate_by_name = True
        
    def __init__(self, **data):
        if 'from' in data:
            data['from_'] = data.pop('from')
        super().__init__(**data)


class ArchitectureDescription(BaseModel):
    """System architecture response model."""
    components: List[Dict[str, Any]]
    connections: List[Dict[str, str]]
