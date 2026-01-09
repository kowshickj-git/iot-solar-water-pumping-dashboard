"""
Data Preprocessing Layer
IEEE Alignment: Working Principle - Signal Conditioning

Responsible for:
- Noise filtering
- Normalization
- Feature extraction
- Sensor data validation
"""

import numpy as np
from typing import Dict, List, Optional, Tuple
from dataclasses import dataclass


@dataclass
class ProcessedData:
    """Preprocessed sensor data structure."""
    raw: Dict
    normalized: Dict
    features: np.ndarray
    quality_score: float
    anomaly_detected: bool


class DataPreprocessor:
    """
    Data Preprocessing Engine
    
    Purpose (IEEE-aligned):
    - Implements signal conditioning from Working Principle
    - Provides clean data to ML and optimization layers
    - Detects sensor anomalies
    
    Visualization mapping:
    - Data quality indicators
    - Sensor health status
    - Signal smoothing visualization
    """
    
    def __init__(self):
        # Normalization ranges (from IEEE paper specifications)
        self.ranges = {
            "turbidity": (0, 200),      # NTU
            "water_level": (0, 100),    # cm
            "voltage": (0, 50),         # V
            "current": (0, 10),         # A
            "temperature": (0, 50),     # °C
            "ph": (0, 14),              # pH scale
            "flow_rate": (0, 100)       # L/min
        }
        
        # Moving average buffers
        self.history_buffer: Dict[str, List[float]] = {
            key: [] for key in self.ranges.keys()
        }
        self.buffer_size = 10
        
    def validate_reading(self, key: str, value: float) -> Tuple[bool, float]:
        """
        Validate a sensor reading against expected ranges.
        
        Returns:
            (is_valid, clipped_value)
        """
        if key not in self.ranges:
            return True, value
            
        min_val, max_val = self.ranges[key]
        
        if value < min_val or value > max_val:
            # Clip to valid range
            clipped = np.clip(value, min_val, max_val)
            return False, clipped
            
        return True, value
    
    def normalize(self, key: str, value: float) -> float:
        """
        Normalize value to [0, 1] range.
        """
        if key not in self.ranges:
            return value
            
        min_val, max_val = self.ranges[key]
        return (value - min_val) / (max_val - min_val)
    
    def denormalize(self, key: str, value: float) -> float:
        """
        Convert normalized value back to original scale.
        """
        if key not in self.ranges:
            return value
            
        min_val, max_val = self.ranges[key]
        return value * (max_val - min_val) + min_val
    
    def moving_average(self, key: str, value: float) -> float:
        """
        Apply moving average filter for noise reduction.
        """
        if key not in self.history_buffer:
            self.history_buffer[key] = []
            
        buffer = self.history_buffer[key]
        buffer.append(value)
        
        if len(buffer) > self.buffer_size:
            buffer.pop(0)
            
        return np.mean(buffer)
    
    def detect_anomaly(self, key: str, value: float) -> bool:
        """
        Detect if a reading is anomalous based on history.
        
        Uses simple z-score method.
        """
        if key not in self.history_buffer:
            return False
            
        buffer = self.history_buffer[key]
        
        if len(buffer) < 3:
            return False
            
        mean = np.mean(buffer)
        std = np.std(buffer)
        
        if std == 0:
            return False
            
        z_score = abs(value - mean) / std
        return z_score > 3  # 3-sigma rule
    
    def process(self, sensor_data: Dict) -> ProcessedData:
        """
        Full preprocessing pipeline.
        
        Args:
            sensor_data: Raw sensor readings
            
        Returns:
            ProcessedData with raw, normalized, and feature data
        """
        normalized = {}
        quality_scores = []
        anomalies = []
        
        for key, value in sensor_data.items():
            if not isinstance(value, (int, float)):
                continue
                
            # Validate
            is_valid, clipped = self.validate_reading(key, value)
            quality_scores.append(1.0 if is_valid else 0.5)
            
            # Smooth
            smoothed = self.moving_average(key, clipped)
            
            # Normalize
            normalized[key] = self.normalize(key, smoothed)
            
            # Check anomaly
            if self.detect_anomaly(key, value):
                anomalies.append(key)
                
        # Extract feature vector for ML
        features = np.array([
            normalized.get("turbidity", 0.5),
            normalized.get("water_level", 0.5),
            normalized.get("voltage", 0.5),
            normalized.get("current", 0.5),
            normalized.get("flow_rate", 0.5)
        ])
        
        return ProcessedData(
            raw=sensor_data,
            normalized=normalized,
            features=features,
            quality_score=np.mean(quality_scores) if quality_scores else 1.0,
            anomaly_detected=len(anomalies) > 0
        )
    
    def get_statistics(self) -> Dict:
        """
        Return buffer statistics for monitoring.
        """
        stats = {}
        for key, buffer in self.history_buffer.items():
            if len(buffer) > 0:
                stats[key] = {
                    "mean": round(np.mean(buffer), 2),
                    "std": round(np.std(buffer), 2),
                    "min": round(min(buffer), 2),
                    "max": round(max(buffer), 2),
                    "samples": len(buffer)
                }
        return stats
