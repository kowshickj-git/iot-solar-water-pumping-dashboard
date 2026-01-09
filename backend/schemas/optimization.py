"""
Optimization Schemas
Data models for optimization-related API endpoints.
"""

from pydantic import BaseModel
from typing import Dict, List, Optional


class OptimizationRequest(BaseModel):
    """Optimization run request model."""
    sensor_data: Optional[Dict[str, float]] = None
    force_run: bool = False


class MLPrediction(BaseModel):
    """ML prediction result model."""
    predicted_turbidity: float
    predicted_energy: float
    confidence: float
    trend: str


class GASolution(BaseModel):
    """GA optimization result model."""
    best_solution: List[float]
    best_fitness: float
    generations: int
    diversity: float


class PSOSolution(BaseModel):
    """PSO optimization result model."""
    optimal_solution: List[float]
    optimal_fitness: float
    iterations: int
    coherence: float


class OptimizationResult(BaseModel):
    """Full optimization pipeline result."""
    success: bool
    pipeline: Dict[str, Dict]
    final_parameters: Dict[str, float]


class GAState(BaseModel):
    """GA algorithm state model."""
    algorithm: str
    purpose: str
    parameters: Dict[str, float]
    bounds: Dict[str, tuple]
    exploration_states: List[Dict]
    convergence_history: List[float]
    ieee_justification: str


class PSOState(BaseModel):
    """PSO algorithm state model."""
    algorithm: str
    purpose: str
    parameters: Dict[str, float]
    bounds: Dict[str, tuple]
    swarm_state: List[Dict]
    convergence_history: List[float]
    global_best: Optional[List[float]]
    ieee_justification: str
