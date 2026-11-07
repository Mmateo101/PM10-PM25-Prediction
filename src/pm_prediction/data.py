"""Obtención y carga de datos (RAMA, REDMET, meteorología, calendarios).

Línea de investigación: Obtención de datos. Ver data/README.md para las fuentes.
"""

from pathlib import Path

DATA_DIR = Path(__file__).resolve().parents[2] / "data"
RAW_DIR = DATA_DIR / "raw"
INTERIM_DIR = DATA_DIR / "interim"
PROCESSED_DIR = DATA_DIR / "processed"

POLLUTANTS = ("PM10", "PM25", "PMCO", "O3", "NO2", "NOX", "NO", "CO", "SO2")


def list_rama_files(raw_dir: Path = RAW_DIR / "rama") -> list[Path]:
    """Return the yearly RAMA archives (``YYRAMA.zip``) sorted by name."""
    return sorted(raw_dir.glob("*RAMA.zip"))


# TODO: load_rama(year, pollutant) -> DataFrame en formato largo (fecha, hora, estación, valor)
# TODO: build_master_table() -> tabla estación × hora × variables
