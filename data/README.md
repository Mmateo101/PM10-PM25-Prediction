# Datos

Esta carpeta **no se sube a git** (solo este README). Estructura esperada:

```text
data/
├── raw/        # descargas originales sin tocar (ej. raw/rama/24RAMA.zip)
├── interim/    # datos limpios en formato largo
└── processed/  # tabla maestra: estación × hora × variables
```

## Fuentes

| Fuente                         | Variables                                | URL                                                    | Estado       |
| ------------------------------ | ---------------------------------------- | ------------------------------------------------------ | ------------ |
| RAMA (SEDEMA)                  | PM10, PM2.5, PMCO, O3, NO2, NOX, CO, SO2 | http://www.aire.cdmx.gob.mx/default.php?opc=%27aKBh%27 | 1986–2026 ✅ |
| REDMET                         | Temperatura, humedad, viento, lluvia     | http://www.aire.cdmx.gob.mx                            | Pendiente    |
| Hoy No Circula / Contingencias | Días con restricción                     | CAMe                                                   | Pendiente    |
| ERA5                           | Altura de capa límite                    | https://cds.climate.copernicus.eu                      | Pendiente    |
| NASA FIRMS                     | Incendios                                | https://firms.modaps.eosdis.nasa.gov                   | Pendiente    |
| CENAPRED                       | Actividad del Popocatépetl               | https://www.gob.mx/cenapred                            | Pendiente    |
| MODIS / Sentinel-5P            | Aerosoles satelitales                    | NASA / Copernicus                                      | Pendiente    |

Agrega una fila por cada fuente nueva (en un PR) con su URL y cobertura temporal.

Los archivos RAMA vienen como `YYRAMA.zip`, uno por año, con un `.xls` por contaminante (`2024PM25.xls`, `2024PM10.xls`, ...). Ponlos en `data/raw/rama/` y usa `pm_prediction.data.list_rama_files()`.
