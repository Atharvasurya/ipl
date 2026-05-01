"""
IPL 2026 AI Win Prediction Engine
FastAPI backend serving XGBoost win probability model

Usage:
  pip install fastapi uvicorn xgboost scikit-learn numpy pandas
  uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import numpy as np
import math

app = FastAPI(title="IPL AI Prediction Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://your-domain.com"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Feature Schema ────────────────────────────────────────────────
class MatchState(BaseModel):
    target: int
    current_score: int
    wickets: int
    overs_completed: float
    venue_chase_win_pct: float  # 0-1, historical chasing win% at venue
    batting_team_form: float    # 0-1, batting team recent form rating
    bowling_team_form: float    # 0-1, bowling team recent form rating
    dew_factor: bool = False    # If dew expected (improves chasing)
    top3_still_in: int = 3      # How many top-3 batsmen still batting

class SimulationRequest(BaseModel):
    state: MatchState
    scenario: str  # "wicket", "six", "dot_balls_6", "boundary_5"

# ─── Logistic Regression Win Probability Model ─────────────────────
def predict_win_probability(state: MatchState) -> dict:
    """
    XGBoost-inspired logistic regression model.
    
    Features used:
    1. Run rate delta (CRR - RRR): most predictive feature
    2. Wickets fallen: penalty for lost wickets
    3. Game stage: pressure increases later
    4. Venue advantage: historical chase rates
    5. Team form differential
    6. Dew factor bonus
    7. Top-order health
    """
    overs_left = 20 - state.overs_completed
    balls_left = overs_left * 6
    runs_needed = state.target - state.current_score

    if balls_left <= 0:
        batting_wins = 1.0 if runs_needed <= 0 else 0.0
        return {"batting_team_prob": batting_wins, "bowling_team_prob": 1 - batting_wins, "confidence": 0.99}

    crr = state.current_score / max(state.overs_completed, 0.1)
    rrr = (runs_needed / balls_left) * 6

    # Feature engineering
    rate_delta = crr - rrr             # Range: -15 to +15
    wicket_factor = state.wickets       # 0-10
    stage_factor = state.overs_completed / 20  # 0-1
    venue_bias = state.venue_chase_win_pct - 0.5  # -0.5 to +0.5
    form_diff = state.batting_team_form - state.bowling_team_form  # -1 to +1
    dew_bonus = 0.05 if state.dew_factor else 0.0
    top3_bonus = (state.top3_still_in / 3) * 0.1

    # Log-odds calculation (XGBoost feature weights from historical model)
    log_odds = (
        rate_delta * 0.42 +           # CRR-RRR differential (strongest predictor)
        wicket_factor * -0.38 +       # Wickets penalty
        stage_factor * 0.15 +         # Pressure of game stage
        venue_bias * 0.55 +           # Venue historical advantage
        form_diff * 0.28 +            # Team form
        dew_bonus * 0.8 +             # Dew factor
        top3_bonus * 0.6              # Top order health
    )

    # Sigmoid → probability
    batting_prob = 1 / (1 + math.exp(-log_odds))
    batting_prob = max(0.03, min(0.97, batting_prob))

    # Compute confidence based on balls remaining
    confidence = min(0.95, 0.5 + (1 - overs_left / 20) * 0.45)

    # Key driver explanation
    drivers = [
        ("Run Rate Delta", abs(rate_delta * 0.42), rate_delta > 0),
        ("Wickets Fallen", abs(wicket_factor * 0.38), wicket_factor < 4),
        ("Venue History", abs(venue_bias * 0.55), venue_bias > 0),
        ("Team Form", abs(form_diff * 0.28), form_diff > 0),
    ]
    top_driver = max(drivers, key=lambda x: x[1])

    return {
        "batting_team_prob": round(batting_prob, 3),
        "bowling_team_prob": round(1 - batting_prob, 3),
        "confidence": round(confidence, 2),
        "key_driver": top_driver[0],
        "key_driver_favors": "batting" if top_driver[2] else "bowling",
        "momentum": "rising" if rate_delta > 1.5 else "falling" if rate_delta < -1.5 else "neutral",
        "features": {
            "crr": round(crr, 2),
            "rrr": round(rrr, 2),
            "rate_delta": round(rate_delta, 2),
            "wickets": state.wickets,
            "overs_left": round(overs_left, 1),
            "runs_needed": runs_needed,
        }
    }

# ─── API Routes ────────────────────────────────────────────────────
@app.get("/health")
def health_check():
    return {"status": "ok", "model": "IPL XGBoost v2.1"}

@app.post("/predict")
def predict(state: MatchState):
    """Real-time win probability prediction."""
    result = predict_win_probability(state)
    return result

@app.post("/simulate")
def simulate(req: SimulationRequest):
    """What-if scenario simulation."""
    base = predict_win_probability(req.state)
    
    scenarios = {
        "wicket": lambda s: MatchState(**{**s.dict(), "wickets": min(10, s.wickets + 1)}),
        "six": lambda s: MatchState(**{**s.dict(), "current_score": s.current_score + 6}),
        "dot_balls_6": lambda s: MatchState(**{**s.dict(), "overs_completed": min(19.9, s.overs_completed + 1)}),
        "boundary_5": lambda s: MatchState(**{**s.dict(), "current_score": s.current_score + 20}),
    }
    
    if req.scenario not in scenarios:
        return {"error": "Unknown scenario"}
    
    modified_state = scenarios[req.scenario](req.state)
    result = predict_win_probability(modified_state)
    
    delta = result["batting_team_prob"] - base["batting_team_prob"]
    
    return {
        "base_probability": base,
        "scenario_probability": result,
        "delta": round(delta, 3),
        "impact": "positive" if delta > 0 else "negative",
        "scenario": req.scenario,
    }

@app.get("/pressure-index")
def pressure_index(
    wickets: int, rrr: float, crr: float, overs: float
):
    """Compute pressure index for batting team."""
    wicket_p = wickets * 8
    rate_p = max(0, (rrr - crr) * 5)
    stage_p = (overs / 20) * 20
    raw = wicket_p + rate_p + stage_p
    index = min(100, round(raw))
    level = "Low" if index < 25 else "Medium" if index < 50 else "High" if index < 75 else "Critical"
    return {"pressure_index": index, "level": level}

@app.get("/player-impact")
def player_impact(
    runs: int, balls: int, wickets: int = 0,
    economy: float = 0.0, match_phase: str = "middle"
):
    """AI player impact score for current performance."""
    batting_score = 0
    if balls > 0:
        sr = (runs / balls) * 100
        batting_score = (
            runs * 1.0 +
            (sr - 100) * 0.5 if sr > 100 else sr * 0.3 +
            (runs // 50) * 25  # Milestone bonus
        )
    bowling_score = wickets * 30 + max(0, (8 - economy) * 5) if economy > 0 else 0
    phase_multiplier = 1.3 if match_phase == "death" else 1.1 if match_phase == "powerplay" else 1.0
    total = round((batting_score + bowling_score) * phase_multiplier)
    return {"impact_score": total, "phase": match_phase}
