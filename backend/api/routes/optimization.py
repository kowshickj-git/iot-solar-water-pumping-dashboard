"""
Optimization API Routes
IEEE Alignment: Proposed Method - GA-PSO Optimization

Provides:
- Optimization results
- Algorithm state
- Convergence data
- Parameter exploration
"""

from fastapi import APIRouter, HTTPException
from typing import Dict, Optional
import numpy as np

from core.ga_optimization import GAOptimizationLayer, GAResult
from core.pso_refinement import PSORefinementLayer, PSOResult
from core.ml_prediction import MLPredictionLayer

router = APIRouter()

# Initialize intelligence layers
ga_layer = GAOptimizationLayer(population_size=30, generations=50)
pso_layer = PSORefinementLayer(swarm_size=20, iterations=30)
ml_layer = MLPredictionLayer()


def get_simulated_sensors() -> Dict:
    """Get current sensor state for optimization."""
    return {
        "turbidity": round(np.random.uniform(30, 70), 1),
        "water_level": round(np.random.uniform(45, 65), 1),
        "voltage": round(np.random.uniform(23, 25), 1),
        "energy": round(np.random.uniform(80, 120), 1)
    }


@router.get("/status")
async def get_optimization_status():
    """
    Get current optimization status.
    
    Dashboard page: Algorithm / ML page - Status panel
    """
    return {
        "status": "ACTIVE",
        "mode": "GA-PSO-HYBRID",
        "ml_prediction": "ENABLED",
        "last_run": "2026-01-01T12:00:00Z",
        "next_scheduled": "2026-01-01T12:05:00Z",
        "cycle_interval_seconds": 300
    }


@router.post("/run")
async def run_optimization():
    """
    Execute full optimization cycle.
    
    IEEE mapping: Proposed Method - Optimization Pipeline
    """
    sensors = get_simulated_sensors()
    
    # Step 1: ML Prediction
    ml_layer.initialize()
    prediction = ml_layer.predict(sensors)
    
    # Step 2: GA Optimization
    ga_result = ga_layer.optimize(sensors)
    
    # Step 3: PSO Refinement
    pso_result = pso_layer.optimize(sensors, ga_result.best_solution)
    
    return {
        "success": True,
        "pipeline": {
            "ml_prediction": {
                "predicted_turbidity": prediction.predicted_turbidity,
                "predicted_energy": prediction.predicted_energy,
                "confidence": prediction.confidence,
                "trend": prediction.trend
            },
            "ga_optimization": {
                "best_solution": ga_result.best_solution.tolist(),
                "best_fitness": round(ga_result.best_fitness, 4),
                "generations": ga_result.generations_run,
                "diversity": round(ga_result.population_diversity, 4)
            },
            "pso_refinement": {
                "optimal_solution": pso_result.optimal_solution.tolist(),
                "optimal_fitness": round(pso_result.optimal_fitness, 4),
                "iterations": pso_result.iterations_run,
                "coherence": round(pso_result.swarm_coherence, 4)
            }
        },
        "final_parameters": {
            "aeration_intensity": round(pso_result.optimal_solution[0], 1),
            "pump_duration": round(pso_result.optimal_solution[1], 0),
            "flow_rate": round(pso_result.optimal_solution[2], 1)
        }
    }


@router.get("/ga/state")
async def get_ga_state():
    """
    Get GA algorithm state.
    
    Dashboard page: Algorithm visualization - GA exploration
    """
    return {
        "algorithm": "Genetic Algorithm",
        "purpose": "Global exploration of solution space",
        "parameters": {
            "population_size": ga_layer.population_size,
            "generations": ga_layer.generations,
            "mutation_rate": ga_layer.mutation_rate,
            "crossover_rate": ga_layer.crossover_rate
        },
        "bounds": ga_layer.bounds,
        "exploration_states": ga_layer.get_exploration_states() if ga_layer.population else [],
        "convergence_history": ga_layer.convergence_history,
        "ieee_justification": "GA explores globally to avoid local minima in multi-objective optimization"
    }


@router.get("/pso/state")
async def get_pso_state():
    """
    Get PSO algorithm state.
    
    Dashboard page: Algorithm visualization - PSO convergence
    """
    return {
        "algorithm": "Particle Swarm Optimization",
        "purpose": "Fine-tuned convergence after GA",
        "parameters": {
            "swarm_size": pso_layer.swarm_size,
            "iterations": pso_layer.iterations,
            "inertia_w": pso_layer.w,
            "cognitive_c1": pso_layer.c1,
            "social_c2": pso_layer.c2
        },
        "bounds": pso_layer.bounds,
        "swarm_state": pso_layer.get_swarm_state() if pso_layer.swarm else [],
        "convergence_history": pso_layer.convergence_history,
        "global_best": pso_layer.global_best_position.tolist() if pso_layer.global_best_position is not None else None,
        "ieee_justification": "PSO refines GA solution for stable real-time control"
    }


@router.get("/ml/state")
async def get_ml_state():
    """
    Get ML prediction layer state.
    
    Dashboard page: Algorithm visualization - ML prediction
    """
    return {
        "algorithm": "Machine Learning Prediction",
        "purpose": "Anticipatory control through forecasting",
        "model_type": "Regression (scikit-learn)",
        "features": ml_layer.feature_names,
        "feature_importance": ml_layer.get_feature_importance(),
        "prediction_horizon_seconds": 300,
        "ieee_justification": "ML enables proactive control rather than reactive response"
    }


@router.get("/convergence")
async def get_convergence_data():
    """
    Get convergence history for visualization.
    
    Dashboard page: Algorithm page - Convergence charts
    """
    return {
        "ga_convergence": {
            "generations": list(range(len(ga_layer.convergence_history))),
            "fitness": ga_layer.convergence_history
        },
        "pso_convergence": {
            "iterations": list(range(len(pso_layer.convergence_history))),
            "fitness": pso_layer.convergence_history
        },
        "visualization_hint": "Plot as line chart with generation/iteration on X-axis"
    }


@router.get("/explanation")
async def get_algorithm_explanation():
    """
    Get examiner-safe algorithm explanation.
    
    Dashboard page: Algorithm page - Explanation panel
    """
    return {
        "pipeline_summary": "ML predicts → GA explores → PSO refines → Controller acts",
        "ml_role": {
            "what": "Predicts short-term turbidity and energy demand",
            "why": "Enables anticipatory control, not reactive control",
            "visualization": "Prediction horizon overlay, future-state glow"
        },
        "ga_role": {
            "what": "Explores wide solution space using evolutionary operators",
            "why": "Avoids local minima in multi-objective optimization",
            "visualization": "Multiple faint solution paths, gradual convergence"
        },
        "pso_role": {
            "what": "Fine-tunes GA solution using swarm intelligence",
            "why": "Fast convergence and stable control parameters",
            "visualization": "Flow vectors aligning, motion smoothing"
        },
        "integration": "Stacked intelligence layers with feedback loop",
        "examiner_defense": "The hybrid approach combines global exploration (GA) with local refinement (PSO), guided by ML prediction for anticipatory control."
    }
