# Contenido final de la presentación (15 de diciembre de 2026)

Presentación del proyecto de investigación a los asesores. Orden del relato:
1. **Este es nuestro proyecto** (portada).
2. **Qué hicimos estas semanas.**
3. **Toda nuestra idea:** problemáticas → pregunta → objetivos → datos y variables → análisis exploratorio → qué tenemos que aprender → quién hace qué y qué entregamos el 12 de enero.

Texto en pantalla mínimo: nombres de conceptos, no oraciones. Lo demás lo dice el presentador (ver `guion.md`). Nombres técnicos en inglés cuando así se usan (MICE, GRIN, LSTM...).

---

## 1. Portada
- **Título:** Predicción de PM10 y PM2.5 en la Ciudad de México
- **Equipo:** Mateo, Biniza, Ian, Fernando, Miguel · Data Science Club
- **Asesores:** Dra. Blanca y Dr. Raúl
- **Fecha:** 15 de diciembre de 2026

## 2. ¿Qué hicimos en estas semanas?
- **Organización:** GitHub (tareas e issues) · Zotero (papers) · 3 juntas semanales
- **Conceptos investigados (uno por persona):**
  - **Miguel — modelos para la CDMX:** paper Ramírez-Montañez (2021), PM10 y PM2.5 con datos de RAMA 2005–2019; redes recurrentes Elman, LSTM y GRU (la mejor fue GRU).
  - **Ian — entender los datos:** análisis estadístico previo para justificar técnicas; paper de PM10 en Monterrey (2010–2018); análisis topológico (TDA) para detectar episodios de alta contaminación (Malasia).
  - **Biniza — datos faltantes:** tipos de faltante MCAR, MAR y MNAR; imputación clásica EM y MICE.
  - **Mateo — grafos y GRIN:** estaciones como nodos conectados por distancia o viento; GRIN = grafos + redes recurrentes para imputar (Cini et al., ICLR 2022); estado del arte: survey *Machine Learning for Urban Air Quality Analytics*.

## 3. Problemáticas: qué le falta a lo que existe
- **Modelos (Miguel):** el paper de la CDMX solo usa el historial de PM; no incluye clima ni dice a cuántas horas predice.
- **Análisis de datos (Ian):** los papers pasan directo al modelo, sin análisis estadístico previo.
- **Datos faltantes (Biniza):** no se revisa por qué faltan los datos (MCAR, MAR o MNAR) antes de imputar.
- **Grafos (Mateo):** la imputación no aprovecha la relación entre estaciones ni entre contaminantes; no encontramos GRIN aplicado a la CDMX.
- **En conjunto:** no encontramos un trabajo que una análisis estadístico + imputación con grafos + redes recurrentes para la CDMX. Ese hueco es nuestro aporte.

## 4. Pregunta de investigación
> ¿Cómo se pueden usar la **correlación entre contaminantes** (PM10, PM2.5, SO2, NO2, CO), la **dependencia entre estaciones** y la **autocorrelación en el tiempo** para elegir el **mejor método de imputación** de los datos faltantes de PM10 en la CDMX?

Los tres ingredientes (contaminantes, estaciones, tiempo) deben verse como tres fuentes de información que convergen en el hueco de PM10.

## 5. Objetivos
**General:** determinar qué método de imputación reconstruye mejor los faltantes de PM10 de RAMA, como base para predecir PM10 y PM2.5.

1. **Construir la base de datos:** tabla horaria estación × hora (RAMA + REDMET + fuentes externas) con diccionario de datos. *(12 ene)*
2. **Análisis exploratorio:** porcentaje y tamaño de huecos, prueba MCAR/MAR, correlaciones entre contaminantes, con meteorología y entre estaciones, ACF/PACF. *(12 ene)*
3. **Elegir técnicas y arquitecturas:** candidatos de complejidad creciente, justificados por el análisis: interpolación → EM / MICE → redes recurrentes → GRIN.
4. **Evaluar:** ocultar datos reales con huecos realistas y medir MAE y RMSE por tamaño de hueco, estación y temporada.

## 6. Bases de datos y variables (entrega 12 de enero)
Cada variable entra porque explica cómo se **forma**, se **acumula** o se **mueve** el material particulado.

**RAMA** — Red Automática de Monitoreo Atmosférico, contaminantes por hora y estación (ya descargada).
| Variable | Por qué |
| --- | --- |
| PM10 | la variable a imputar |
| PM2.5 | fracción fina de PM10, la más correlacionada |
| PMCO | fracción gruesa: polvo y construcción |
| NO2 / NOX | tráfico; forman nitratos (aerosol secundario) |
| CO | trazador de combustión, sube en horas pico |
| SO2 | industria y Popocatépetl; forman sulfatos |
| O3 | fotoquímica de la tarde, aerosol orgánico secundario |

**REDMET** — Red de Meteorología y Radiación Solar, por hora y estación.
| Variable | Por qué |
| --- | --- |
| Temperatura (TMP) | inversión térmica en mañanas frías atrapa partículas |
| Humedad relativa (RH) | las partículas absorben agua y crecen; la lluvia las limpia |
| Velocidad del viento (WSP) | viento débil acumula; fuerte levanta polvo |
| Dirección del viento (WDR) | de qué estación a cuál viaja el aire: aristas del grafo |
| Presión (PBa) | alta presión estabiliza la atmósfera (episodio mayo 2019) |
| Radiación UVA / UVB | fotoquímica y crecimiento de la capa de mezcla |

**Bases nuevas que proponemos:**
| Base | Qué aporta | Cuándo |
| --- | --- | --- |
| Metadatos de estaciones | coordenadas y altitud → grafo por distancia | 12 ene |
| Calendario | hora, día, festivos, fuegos artificiales, contingencias, Hoy No Circula | 12 ene |
| ERA5 (Copernicus) | altura de capa límite y lluvia (REDMET no la mide) | 12 ene si da tiempo |
| NASA FIRMS | incendios cercanos (episodio mayo 2019) | 12 ene si da tiempo |
| CENAPRED | actividad del Popocatépetl | siguiente etapa |
| MODIS / Sentinel-5P | aerosoles satelitales | siguiente etapa |

Dato para una nota a mano: mayo de 2019, contingencia extraordinaria por PM2.5 por incendios + alta presión (158 puntos en Nezahualcóyotl, 14 de mayo).

## 7. Análisis exploratorio de datos (siguiente paso — 12 de enero)
Remarcar: **no trabajamos del 20 de diciembre al 2 de enero**, así que son **dos semanas de trabajo**.
- Valores faltantes: porcentaje por estación y tamaño de hueco
- Índices MCAR, MAR, MNAR (prueba de Little, regresión logística del indicador de faltante)
- Correlaciones entre contaminantes
- Correlación con variables meteorológicas
- Dependencia entre estaciones (correlación contra distancia; grafo)
- Autocorrelación en el tiempo (ACF, PACF; ciclos diario, semanal y anual)

## 8. Cosas que tenemos que aprender
- **Teoría ML / Deep Learning:**
  - Modelos: red neuronal artificial; redes recurrentes Elman, LSTM, GRU (estructura 50-250-1)
  - Imputación: MICE; GRIN
- **Teoría estadística:**
  - Análisis estadístico multivariado
  - Series de tiempo: ACF, PACF
  - Pruebas de faltantes: MCAR, MAR, MNAR
- **Herramientas:**
  - Deep Learning: Keras, PyTorch, PyTorch Geometric, Torch Spatiotemporal, PyPOTS
  - Estadística: statsmodels, scikit-learn
  - TDA: giotto-tda, persim, mogutda, ripser.py, gudhi

## 9. Timetable: quién hace qué y qué entregamos
**Ventanas:** Semana 1 = 15–19 dic · Descanso = 20 dic–2 ene (sin trabajo) · Semana 2 = 4–11 ene · **Entrega = 12 ene: base de datos + análisis exploratorio.**

| Persona | Aprender (15–19 dic) | Base de datos | Notebook (4–9 ene) | Documento |
| --- | --- | --- | --- | --- |
| **Mateo** | PyTorch Geometric, Torch Spatiotemporal (GRIN) | Limpiar RAMA (15–19 dic); tabla maestra estación × hora con Fernando (4–6 ene) | `01_construccion_base` (con Fernando) y `05_estaciones`: correlación vs. distancia, grafo | Propuesta y `references.bib` |
| **Fernando** | APIs de ERA5 y NASA FIRMS; series horarias en pandas | REDMET (15–19 dic); metadatos y calendario (4–6 ene); ERA5 y FIRMS si da tiempo (7–9 ene) | `01_construccion_base` (con Mateo) | Diccionario de datos |
| **Biniza** | MICE, EM, prueba de Little; PyPOTS | — | `02_faltantes`: % por estación, tamaño de hueco, MCAR/MAR | Sección de faltantes del reporte |
| **Ian** | Estadística multivariada; ACF/PACF en statsmodels | — | `03_correlaciones`: entre contaminantes y con meteorología | Coordina el reporte del EDA (9–11 ene) |
| **Miguel** | Elman, LSTM, GRU en PyTorch o Keras | — | `04_series_tiempo`: ACF, PACF, ciclos diario/semanal/anual | Sección de series de tiempo del reporte |

Hitos: tabla maestra lista el **6 de enero** · notebooks 02–05 del **4 al 9 de enero** (arrancan con RAMA limpia) · reporte del EDA **9–11 de enero** · **entrega 12 de enero**.

Las cuatro categorías que deben verse en la slide: **Aprender · Base de datos · Notebooks · Documentos**.
