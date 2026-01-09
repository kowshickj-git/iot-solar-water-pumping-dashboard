"""
Metrics Schemas
Data models for metrics and analytics API endpoints.
"""

from pydantic import BaseModel
from typing import Dict, List, Optional


class KPIItem(BaseModel):
    """Single KPI item model."""
    id: str
    label: str
    value: float
    unit: str
    trend: str
    change: str
    status: str


class PerformanceMetrics(BaseModel):
    """Current performance metrics model."""
    current_metrics: Dict[str, float]
    kpis: Dict[str, float]
    timestamp: str


class BaselineMetrics(BaseModel):
    """Baseline system metrics model."""
    label: str
    description: str
    metrics: Dict[str, float]


class OptimizedMetrics(BaseModel):
    """Optimized system metrics model."""
    label: str
    description: str
    metrics: Dict[str, float]


class StatisticalSignificance(BaseModel):
    """Statistical significance data model."""
    p_value: float
    confidence_level: str
    sample_size: int
    test_type: str


class ComparisonData(BaseModel):
    """Baseline vs optimized comparison model."""
    baseline: BaselineMetrics
    optimized: OptimizedMetrics
    improvements: Dict[str, str]
    statistical_significance: StatisticalSignificance
    ieee_alignment: str


class TimeSeriesEntry(BaseModel):
    """Time series data entry model."""
    labels: List[int]
    values: List[float]


class TimeSeriesData(BaseModel):
    """Time series data for charts model."""
    turbidity: Dict[str, List]
    energy: Dict[str, List]
    flow_rate: Dict[str, List]
