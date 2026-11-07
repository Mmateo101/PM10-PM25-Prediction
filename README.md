# PM10 & PM2.5 Prediction

Grupo de investigación del **Data Science Club** para predecir **PM10 y PM2.5** en la Zona Metropolitana del Valle de México (ZMVM), donde la contaminación afecta a más de 20 millones de personas.

> **Visión:** un modelo que prediga PM10 o PM2.5 respondiendo dos preguntas: **¿cuánto a futuro?** (horizonte: 1 h, 2 h, 24 h) y **¿dónde?** (qué zona de la ciudad).

## Cómo nos organizamos

| Qué                   | Dónde                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------- |
| Tareas y deadlines    | [GitHub Project: PM10-PM2.5 Team Management](https://github.com/users/Mmateo101/projects/3)                                   |
| Tareas individuales   | [Issues](../../issues): un issue padre por tarea, un sub-issue por persona                  |
| Foro, ideas y mejoras | [Discussions](../../discussions)                                                            |
| Papers                | Biblioteca de grupo en **Zotero** → `references.bib` (ver [docs/zotero.md](docs/zotero.md)) |
| Manuscrito            | `docs/manuscript/` (LaTeX, `make pdf`)                                                      |
| Código                | `src/pm_prediction/` (paquete) y `scripts/`                                                 |

Flujo de trabajo, ramas y PRs: [CONTRIBUTING.md](CONTRIBUTING.md).

## Equipo

| Persona           | Rol             |
| ----------------- | --------------- |
| Mateo             | Project Manager |
| Miguel Villafuerte | Investigador   |
| Alexia            | Investigadora   |
| Jeremy            | Investigador    |
| Ian               | Investigador    |

## Plan por etapas (milestones)

| Etapa | Objetivo                                                                                      |
| ----- | --------------------------------------------------------------------------------------------- |
| 0     | **Arranque:** Zotero, estado del arte, profesor asesor, foro de mejoras                        |
| 1     | **Bases de datos:** inventario de fuentes y una gran tabla maestra por estación y hora         |
| 2     | **Imputación / interpolación:** llenar huecos y evaluar métodos (RMSE/MAE por tamaño de hueco) |
| 3     | **Modelos predictivos:** baselines (persistencia) → ML / series de tiempo; horizonte y métrica |
| 4     | **Análisis y manuscrito:** interpretación de resultados y escritura                            |

## Líneas de investigación

| Línea                    | Enfoque                                                                                    | Módulo                     |
| ------------------------ | ------------------------------------------------------------------------------------------ | -------------------------- |
| Obtención de datos       | RAMA, REDMET, Hoy No Circula, ERA5, NASA FIRMS, CENAPRED, CAMe, MODIS / Sentinel-5P         | `pm_prediction.data`       |
| Imputación de datos      | Interpolación, estacional, KNN, MICE, estaciones vecinas                                   | `pm_prediction.imputation` |
| Modelo predictivo        | Horizonte (1 h, 2 h, 24 h), valores discretos vs. curva continua                           | `pm_prediction.models`     |
| Simulación de dispersión | Pluma gaussiana → advección-difusión → HYSPLIT / WRF-Chem                                  | `pm_prediction.simulation` |

Retos conocidos: datos faltantes, falta de variables explicativas, eventos extremos y cambios de régimen.

## Estructura

```text
.
├── data/                 # NO se sube a git (raw/, interim/, processed/)
├── docs/
│   ├── manuscript/       # artículo en LaTeX (make pdf)
│   ├── propuesta/        # documento y presentación iniciales del proyecto
│   ├── reports/          # reportes por etapa (PDF)
│   └── zotero.md         # cómo usar Zotero y el conector MCP
├── notebooks/            # exploración (NN-iniciales-tema.ipynb)
├── scripts/              # scripts sueltos (descargas, checks)
├── src/pm_prediction/    # data, imputation, features, models, simulation, evaluation
├── references.bib        # generado por Zotero; no editar a mano
└── pyproject.toml        # dependencias (uv)
```

## Setup rápido

```bash
uv sync                               # crea .venv con las dependencias
uv run python scripts/check_bib.py    # valida references.bib
make pdf                              # compila el manuscrito (LaTeX local o Docker)
```
