"""
Application Configuration
Environment-aware settings for the intelligence core.
"""

from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """Global application settings."""
    
    # Application
    APP_NAME: str = "IoT Solar Wastewater Treatment System"
    DEBUG: bool = True
    
    # CORS
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173"
    ]
    
    # Intelligence Layer Configuration
    ML_MODEL_PATH: str = "models/turbidity_predictor.pkl"
    GA_POPULATION_SIZE: int = 50
    GA_GENERATIONS: int = 100
    PSO_SWARM_SIZE: int = 30
    PSO_ITERATIONS: int = 50
    
    # System Thresholds (from IEEE paper)
    TURBIDITY_THRESHOLD_HIGH: float = 100.0  # NTU
    TURBIDITY_THRESHOLD_LOW: float = 10.0    # NTU
    WATER_LEVEL_MIN: float = 20.0            # cm
    WATER_LEVEL_MAX: float = 80.0            # cm
    ENERGY_EFFICIENCY_TARGET: float = 0.85   # 85%
    
    # Sensor Sampling
    SENSOR_SAMPLE_RATE: float = 1.0  # seconds
    
    class Config:
        env_file = ".env"


settings = Settings()
