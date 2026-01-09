"""
Genetic Algorithm Optimization Layer
IEEE Alignment: Proposed Method - Meta-Heuristic Optimization (GA)

Responsible for:
- Global exploration of solution space
- Avoiding local minima
- Identifying near-optimal aeration & pump schedules
"""

import numpy as np
from typing import Dict, List, Tuple, Callable, Optional
from dataclasses import dataclass


@dataclass
class GAIndividual:
    """Represents a single solution in the population."""
    genes: np.ndarray  # [aeration_intensity, pump_duration, flow_rate]
    fitness: float
    generation: int


@dataclass
class GAResult:
    """GA optimization output structure."""
    best_solution: np.ndarray
    best_fitness: float
    convergence_history: List[float]
    generations_run: int
    population_diversity: float


class GAOptimizationLayer:
    """
    Genetic Algorithm Optimization Engine
    
    Purpose (IEEE-aligned):
    - Explores WIDE solution space
    - Avoids local minima
    - Identifies near-optimal control parameters
    
    Objective functions:
    - Maximize turbidity reduction
    - Minimize energy consumption
    
    Visualization mapping:
    - Multiple faint solution paths
    - System exploring different states
    - Gradual convergence animation
    """
    
    def __init__(
        self,
        population_size: int = 50,
        generations: int = 100,
        mutation_rate: float = 0.1,
        crossover_rate: float = 0.8
    ):
        self.population_size = population_size
        self.generations = generations
        self.mutation_rate = mutation_rate
        self.crossover_rate = crossover_rate
        
        # Parameter bounds (from IEEE paper)
        self.bounds = {
            "aeration_intensity": (0.0, 100.0),   # percentage
            "pump_duration": (0.0, 3600.0),       # seconds
            "flow_rate": (0.0, 50.0)              # liters/min
        }
        
        self.best_individual: Optional[GAIndividual] = None
        self.population: List[GAIndividual] = []
        self.convergence_history: List[float] = []
        
    def initialize_population(self) -> List[GAIndividual]:
        """
        Create initial random population.
        
        Each individual represents a potential control configuration.
        """
        population = []
        for _ in range(self.population_size):
            genes = np.array([
                np.random.uniform(*self.bounds["aeration_intensity"]),
                np.random.uniform(*self.bounds["pump_duration"]),
                np.random.uniform(*self.bounds["flow_rate"])
            ])
            individual = GAIndividual(genes=genes, fitness=0.0, generation=0)
            population.append(individual)
        return population
    
    def fitness_function(
        self,
        genes: np.ndarray,
        current_state: Dict
    ) -> float:
        """
        Evaluate fitness of a solution.
        
        IEEE alignment: Multi-objective optimization
        - Maximize: Turbidity reduction
        - Minimize: Energy consumption
        """
        aeration, pump_duration, flow_rate = genes
        
        # Placeholder fitness calculation
        # TODO: Replace with actual system model
        
        # Simulated turbidity reduction (higher is better)
        turbidity_score = (aeration * 0.5 + flow_rate * 0.3) / 100
        
        # Simulated energy efficiency (lower consumption is better)
        energy_penalty = (pump_duration / 3600) * 0.2 + (aeration / 100) * 0.3
        
        # Combined fitness (maximize)
        fitness = turbidity_score - energy_penalty + 0.5
        
        return max(0.0, fitness)
    
    def selection(self, population: List[GAIndividual]) -> List[GAIndividual]:
        """
        Tournament selection for parent selection.
        """
        selected = []
        tournament_size = 3
        
        for _ in range(len(population)):
            tournament = np.random.choice(population, tournament_size, replace=False)
            winner = max(tournament, key=lambda x: x.fitness)
            selected.append(winner)
            
        return selected
    
    def crossover(
        self,
        parent1: GAIndividual,
        parent2: GAIndividual,
        generation: int
    ) -> Tuple[GAIndividual, GAIndividual]:
        """
        Single-point crossover between two parents.
        """
        if np.random.random() < self.crossover_rate:
            point = np.random.randint(1, len(parent1.genes))
            
            child1_genes = np.concatenate([
                parent1.genes[:point],
                parent2.genes[point:]
            ])
            child2_genes = np.concatenate([
                parent2.genes[:point],
                parent1.genes[point:]
            ])
        else:
            child1_genes = parent1.genes.copy()
            child2_genes = parent2.genes.copy()
            
        return (
            GAIndividual(genes=child1_genes, fitness=0.0, generation=generation),
            GAIndividual(genes=child2_genes, fitness=0.0, generation=generation)
        )
    
    def mutate(self, individual: GAIndividual) -> GAIndividual:
        """
        Apply mutation to an individual.
        """
        mutated_genes = individual.genes.copy()
        
        for i, (param, bounds) in enumerate(self.bounds.items()):
            if np.random.random() < self.mutation_rate:
                # Gaussian mutation
                mutation = np.random.normal(0, (bounds[1] - bounds[0]) * 0.1)
                mutated_genes[i] = np.clip(
                    mutated_genes[i] + mutation,
                    bounds[0],
                    bounds[1]
                )
                
        return GAIndividual(
            genes=mutated_genes,
            fitness=individual.fitness,
            generation=individual.generation
        )
    
    def optimize(self, current_state: Dict) -> GAResult:
        """
        Run full GA optimization cycle.
        
        Args:
            current_state: Current system sensor readings
            
        Returns:
            GAResult with best solution and convergence data
        """
        # Initialize
        self.population = self.initialize_population()
        self.convergence_history = []
        
        # Evaluate initial population
        for ind in self.population:
            ind.fitness = self.fitness_function(ind.genes, current_state)
            
        # Evolution loop
        for gen in range(self.generations):
            # Selection
            parents = self.selection(self.population)
            
            # Create next generation
            next_population = []
            for i in range(0, len(parents) - 1, 2):
                child1, child2 = self.crossover(parents[i], parents[i+1], gen)
                child1 = self.mutate(child1)
                child2 = self.mutate(child2)
                next_population.extend([child1, child2])
                
            # Evaluate fitness
            for ind in next_population:
                ind.fitness = self.fitness_function(ind.genes, current_state)
                
            # Elitism: keep best from previous generation
            best_prev = max(self.population, key=lambda x: x.fitness)
            worst_next = min(next_population, key=lambda x: x.fitness)
            next_population.remove(worst_next)
            next_population.append(best_prev)
            
            self.population = next_population
            
            # Track convergence
            best_fitness = max(ind.fitness for ind in self.population)
            self.convergence_history.append(best_fitness)
            
        # Get best solution
        self.best_individual = max(self.population, key=lambda x: x.fitness)
        
        # Calculate diversity
        genes_matrix = np.array([ind.genes for ind in self.population])
        diversity = np.mean(np.std(genes_matrix, axis=0))
        
        return GAResult(
            best_solution=self.best_individual.genes,
            best_fitness=self.best_individual.fitness,
            convergence_history=self.convergence_history,
            generations_run=self.generations,
            population_diversity=diversity
        )
    
    def get_exploration_states(self) -> List[Dict]:
        """
        Return population states for visualization.
        
        Used by 3D UI to show GA exploration paths.
        """
        return [
            {
                "aeration": ind.genes[0],
                "pump_duration": ind.genes[1],
                "flow_rate": ind.genes[2],
                "fitness": ind.fitness,
                "generation": ind.generation
            }
            for ind in self.population[:10]  # Top 10 for visualization
        ]
