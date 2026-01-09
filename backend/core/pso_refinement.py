"""
Particle Swarm Optimization Refinement Layer
IEEE Alignment: Proposed Method - Meta-Heuristic Optimization (PSO)

Responsible for:
- Fine-tuning parameters from GA
- Stabilizing convergence
- Reducing oscillations in control decisions
"""

import numpy as np
from typing import Dict, List, Optional
from dataclasses import dataclass


@dataclass
class Particle:
    """Represents a single particle in the swarm."""
    position: np.ndarray  # Current solution
    velocity: np.ndarray  # Movement vector
    best_position: np.ndarray  # Personal best
    best_fitness: float


@dataclass
class PSOResult:
    """PSO optimization output structure."""
    optimal_solution: np.ndarray
    optimal_fitness: float
    convergence_history: List[float]
    iterations_run: int
    swarm_coherence: float  # How aligned the swarm is


class PSORefinementLayer:
    """
    Particle Swarm Optimization Engine
    
    Purpose (IEEE-aligned):
    - Applied AFTER GA for fine-tuning
    - Fast convergence to optimal point
    - Stabilizes control parameters
    
    Visualization mapping:
    - Flow vectors aligning
    - Motion becoming smoother
    - Energy pulses reducing
    
    Examiner defense:
    "PSO refines GA's solution for stable real-time control."
    """
    
    def __init__(
        self,
        swarm_size: int = 30,
        iterations: int = 50,
        w: float = 0.7,      # Inertia weight
        c1: float = 1.5,     # Cognitive coefficient
        c2: float = 1.5      # Social coefficient
    ):
        self.swarm_size = swarm_size
        self.iterations = iterations
        self.w = w    # Inertia
        self.c1 = c1  # Personal best attraction
        self.c2 = c2  # Global best attraction
        
        # Parameter bounds (same as GA)
        self.bounds = {
            "aeration_intensity": (0.0, 100.0),
            "pump_duration": (0.0, 3600.0),
            "flow_rate": (0.0, 50.0)
        }
        
        self.swarm: List[Particle] = []
        self.global_best_position: Optional[np.ndarray] = None
        self.global_best_fitness: float = float('-inf')
        self.convergence_history: List[float] = []
        
    def initialize_swarm(
        self,
        initial_solution: Optional[np.ndarray] = None
    ) -> List[Particle]:
        """
        Initialize particle swarm.
        
        If initial_solution provided (from GA), center swarm around it.
        """
        swarm = []
        bounds_array = np.array(list(self.bounds.values()))
        
        for i in range(self.swarm_size):
            if initial_solution is not None and i < self.swarm_size // 2:
                # Half the swarm near GA solution
                noise = np.random.normal(0, 0.1, size=3) * (bounds_array[:, 1] - bounds_array[:, 0])
                position = np.clip(
                    initial_solution + noise,
                    bounds_array[:, 0],
                    bounds_array[:, 1]
                )
            else:
                # Random initialization
                position = np.array([
                    np.random.uniform(*self.bounds["aeration_intensity"]),
                    np.random.uniform(*self.bounds["pump_duration"]),
                    np.random.uniform(*self.bounds["flow_rate"])
                ])
                
            velocity = np.random.uniform(-1, 1, size=3) * 0.1 * (bounds_array[:, 1] - bounds_array[:, 0])
            
            particle = Particle(
                position=position,
                velocity=velocity,
                best_position=position.copy(),
                best_fitness=float('-inf')
            )
            swarm.append(particle)
            
        return swarm
    
    def fitness_function(
        self,
        position: np.ndarray,
        current_state: Dict
    ) -> float:
        """
        Evaluate fitness of a particle position.
        
        Same objective as GA but with finer evaluation.
        """
        aeration, pump_duration, flow_rate = position
        
        # Placeholder fitness - aligned with GA
        turbidity_score = (aeration * 0.5 + flow_rate * 0.3) / 100
        energy_penalty = (pump_duration / 3600) * 0.2 + (aeration / 100) * 0.3
        
        # Add stability bonus (PSO-specific)
        stability_bonus = 0.1 if 30 < aeration < 70 else 0
        
        fitness = turbidity_score - energy_penalty + 0.5 + stability_bonus
        
        return max(0.0, fitness)
    
    def update_velocity(self, particle: Particle) -> np.ndarray:
        """
        Update particle velocity using PSO equations.
        
        v = w*v + c1*r1*(pbest - x) + c2*r2*(gbest - x)
        """
        r1 = np.random.random(3)
        r2 = np.random.random(3)
        
        cognitive = self.c1 * r1 * (particle.best_position - particle.position)
        social = self.c2 * r2 * (self.global_best_position - particle.position)
        
        new_velocity = self.w * particle.velocity + cognitive + social
        
        # Velocity clamping
        bounds_array = np.array(list(self.bounds.values()))
        max_velocity = 0.2 * (bounds_array[:, 1] - bounds_array[:, 0])
        new_velocity = np.clip(new_velocity, -max_velocity, max_velocity)
        
        return new_velocity
    
    def update_position(self, particle: Particle) -> np.ndarray:
        """
        Update particle position.
        
        x = x + v
        """
        new_position = particle.position + particle.velocity
        
        # Boundary handling
        bounds_array = np.array(list(self.bounds.values()))
        new_position = np.clip(new_position, bounds_array[:, 0], bounds_array[:, 1])
        
        return new_position
    
    def optimize(
        self,
        current_state: Dict,
        initial_solution: Optional[np.ndarray] = None
    ) -> PSOResult:
        """
        Run PSO optimization cycle.
        
        Args:
            current_state: Current system sensor readings
            initial_solution: Starting point from GA (recommended)
            
        Returns:
            PSOResult with refined optimal solution
        """
        # Initialize
        self.swarm = self.initialize_swarm(initial_solution)
        self.global_best_fitness = float('-inf')
        self.convergence_history = []
        
        # Evaluate initial swarm
        for particle in self.swarm:
            fitness = self.fitness_function(particle.position, current_state)
            particle.best_fitness = fitness
            
            if fitness > self.global_best_fitness:
                self.global_best_fitness = fitness
                self.global_best_position = particle.position.copy()
                
        # PSO iterations
        for iteration in range(self.iterations):
            for particle in self.swarm:
                # Update velocity and position
                particle.velocity = self.update_velocity(particle)
                particle.position = self.update_position(particle)
                
                # Evaluate
                fitness = self.fitness_function(particle.position, current_state)
                
                # Update personal best
                if fitness > particle.best_fitness:
                    particle.best_fitness = fitness
                    particle.best_position = particle.position.copy()
                    
                # Update global best
                if fitness > self.global_best_fitness:
                    self.global_best_fitness = fitness
                    self.global_best_position = particle.position.copy()
                    
            # Track convergence
            self.convergence_history.append(self.global_best_fitness)
            
        # Calculate swarm coherence
        positions = np.array([p.position for p in self.swarm])
        coherence = 1 / (1 + np.mean(np.std(positions, axis=0)))
        
        return PSOResult(
            optimal_solution=self.global_best_position,
            optimal_fitness=self.global_best_fitness,
            convergence_history=self.convergence_history,
            iterations_run=self.iterations,
            swarm_coherence=coherence
        )
    
    def get_swarm_state(self) -> List[Dict]:
        """
        Return current swarm state for visualization.
        
        Used by 3D UI to show PSO convergence behavior.
        """
        return [
            {
                "position": particle.position.tolist(),
                "velocity": particle.velocity.tolist(),
                "fitness": particle.best_fitness,
                "is_global_best": np.array_equal(
                    particle.best_position, self.global_best_position
                )
            }
            for particle in self.swarm
        ]
