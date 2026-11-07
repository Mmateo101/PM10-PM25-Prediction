"""Modelos predictivos de PM10 y PM2.5.

Empezar por el baseline de persistencia (predicción = último valor observado)
y comparar todo contra él. Definir horizonte (1 h, 2 h, 24 h) y métrica.
"""

import pandas as pd


def persistence_forecast(series: pd.Series, horizon: int = 1) -> pd.Series:
    """Baseline: the forecast at t + horizon is the value observed at t."""
    return series.shift(horizon)
