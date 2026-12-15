/* Contenido de la presentación (fuente: docs/presentacion/contenido.md).
   Solo nombres en pantalla; el presentador explica. tags = notas a mano (solo con la viñeta en foco).
   note = nota a mano en la tarjeta de la subsección. ac = acento de la sección. */
window.TREE = [
  { id: 'hicimos', label: '¿Qué hicimos estas semanas?', ac: '#C65A3A', sb: 'Organización · Miguel · Ian · Biniza · Mateo', kids: [
    { id: 'org', label: 'Organización', kids: [
      { id: 'github', label: 'GitHub', tags: ['tareas e issues'] },
      { id: 'zotero', label: 'Zotero', tags: ['biblioteca de papers'] },
      { id: 'juntas', label: '3 juntas semanales', tags: [] } ] },
    { id: 'miguel', label: 'Miguel · Modelos para la CDMX', kids: [
      { id: 'ramirez', label: 'Ramírez-Montañez (2021)', tags: ['PM10 y PM2.5', 'RAMA 2005–2019'] },
      { id: 'rnn3', label: 'Elman · LSTM · GRU', tags: ['redes recurrentes', 'la mejor fue GRU'] } ] },
    { id: 'ian', label: 'Ian · Entender los datos', kids: [
      { id: 'estad', label: 'Análisis estadístico previo', tags: ['para justificar las técnicas'] },
      { id: 'mty', label: 'PM10 en Monterrey', tags: ['2010–2018'] },
      { id: 'tda', label: 'Análisis topológico (TDA)', tags: ['episodios de alta contaminación', 'Malasia'] } ] },
    { id: 'biniza', label: 'Biniza · Datos faltantes', kids: [
      { id: 'mcar', label: 'MCAR', tags: ['falta completamente al azar'] },
      { id: 'mar', label: 'MAR', tags: ['falta por otra variable que sí vemos'] },
      { id: 'mnar', label: 'MNAR', tags: ['falta por el propio valor: el sensor se satura'] },
      { id: 'em', label: 'EM', tags: ['imputación clásica'] },
      { id: 'mice', label: 'MICE', tags: ['imputación clásica'] } ] },
    { id: 'mateo', label: 'Mateo · Grafos y GRIN', kids: [
      { id: 'grafo', label: 'Estaciones como grafo', tags: ['conectadas por distancia o viento'] },
      { id: 'grin', label: 'GRIN', tags: ['grafos + redes recurrentes para imputar', 'Cini et al., ICLR 2022'] },
      { id: 'survey', label: 'Estado del arte', tags: ['survey: Machine Learning for Urban Air Quality Analytics'] } ] } ] },

  { id: 'problemas', label: 'Problemáticas', ac: '#7D5BA6', sb: 'Qué le falta a lo que existe', kids: [
    { id: 'p_modelos', label: 'Solo el historial de PM', tags: ['Miguel · modelos', 'sin clima', '¿a cuántas horas predice?'] },
    { id: 'p_analisis', label: 'Directo al modelo', tags: ['Ian · análisis de datos', 'sin análisis estadístico previo'] },
    { id: 'p_falt', label: '¿Por qué faltan?', tags: ['Biniza · datos faltantes', 'no se revisa si es MCAR, MAR o MNAR'] },
    { id: 'p_grafos', label: 'Estaciones aisladas', tags: ['Mateo · grafos', 'no usa la relación entre estaciones ni contaminantes', 'no encontramos GRIN en la CDMX'] },
    { id: 'p_hueco', label: 'Nuestro aporte', tags: ['análisis estadístico + imputación con grafos + redes recurrentes', 'para la CDMX'] } ] },

  { id: 'pregunta', label: 'Pregunta de investigación', ac: '#1E5AA0', sb: 'contaminantes · estaciones · tiempo → el hueco de PM10', kids: [
    { id: 'q_cont', label: 'Correlación entre contaminantes', tags: ['pista 1', 'PM10 · PM2.5 · SO₂ · NO₂ · CO'] },
    { id: 'q_est', label: 'Dependencia entre estaciones', tags: ['pista 2', 'las estaciones vecinas'] },
    { id: 'q_tiempo', label: 'Autocorrelación en el tiempo', tags: ['pista 3', 'las horas de antes y de después'] },
    { id: 'q_metodo', label: 'Mejor método de imputación', tags: ['datos faltantes de PM10 en la CDMX'] } ] },

  { id: 'objetivos', label: 'Objetivos', ac: '#4D8A45', sb: 'Un objetivo general · cuatro específicos', kids: [
    { id: 'og', label: 'Objetivo general', kids: [
      { id: 'o_general', label: 'Qué imputación reconstruye mejor PM10', tags: ['faltantes de PM10 de RAMA', 'base para predecir PM10 y PM2.5'] } ] },
    { id: 'oe', label: 'Objetivos específicos', note: '1 y 2 se entregan el 12 de enero', kids: [
      { id: 'o_base', label: '1 · Construir la base de datos', tags: ['tabla horaria estación × hora', 'RAMA + REDMET + fuentes externas', 'diccionario de datos · 12 ene'] },
      { id: 'o_eda', label: '2 · Análisis exploratorio', tags: ['% y tamaño de huecos · prueba MCAR/MAR', 'correlaciones · ACF/PACF · 12 ene'] },
      { id: 'o_tecnicas', label: '3 · Elegir técnicas y arquitecturas', tags: ['complejidad creciente, justificada por el análisis'] },
      { id: 'o_evaluar', label: '4 · Evaluar', tags: ['ocultar datos reales con huecos realistas', 'MAE y RMSE por hueco, estación y temporada'] } ] } ] },

  { id: 'datos', label: 'Bases de datos y variables', ac: '#D9950F', sb: 'cada variable explica cómo se forma, se acumula o se mueve el PM · entrega 12 de enero', kids: [
    { id: 'rama', label: 'RAMA', note: 'Red Automática de Monitoreo Atmosférico · por hora y estación · ya descargada', kids: [
      { id: 'v_pm10', label: 'PM10', tags: ['la variable a imputar'] },
      { id: 'v_pm25', label: 'PM2.5', tags: ['fracción fina de PM10, la más correlacionada'] },
      { id: 'v_pmco', label: 'PMCO', tags: ['fracción gruesa: polvo y construcción'] },
      { id: 'v_no2', label: 'NO₂ / NOₓ', tags: ['tráfico; forman nitratos (aerosol secundario)'] },
      { id: 'v_co', label: 'CO', tags: ['trazador de combustión, sube en horas pico'] },
      { id: 'v_so2', label: 'SO₂', tags: ['industria y Popocatépetl; forman sulfatos'] },
      { id: 'v_o3', label: 'O₃', tags: ['fotoquímica de la tarde', 'aerosol orgánico secundario'] } ] },
    { id: 'redmet', label: 'REDMET', note: 'Red de Meteorología y Radiación Solar · por hora y estación', kids: [
      { id: 'v_tmp', label: 'Temperatura (TMP)', tags: ['inversión térmica en mañanas frías atrapa partículas'] },
      { id: 'v_rh', label: 'Humedad relativa (RH)', tags: ['las partículas absorben agua y crecen', 'la lluvia las limpia'] },
      { id: 'v_wsp', label: 'Velocidad del viento (WSP)', tags: ['viento débil acumula; fuerte levanta polvo'] },
      { id: 'v_wdr', label: 'Dirección del viento (WDR)', tags: ['de qué estación a cuál viaja el aire', 'aristas del grafo'] },
      { id: 'v_pba', label: 'Presión (PBa)', tags: ['alta presión estabiliza la atmósfera', 'episodio mayo 2019'] },
      { id: 'v_uv', label: 'Radiación UVA / UVB', tags: ['fotoquímica y crecimiento de la capa de mezcla'] } ] },
    { id: 'nuevas', label: 'Bases nuevas que proponemos', note: 'cuándo: en cada nota amarilla', kids: [
      { id: 'n_meta', label: 'Metadatos de estaciones', tags: ['coordenadas y altitud → grafo por distancia'] },
      { id: 'n_cal', label: 'Calendario', tags: ['hora, día, festivos, fuegos artificiales', 'contingencias, Hoy No Circula'] },
      { id: 'n_era5', label: 'ERA5 (Copernicus)', tags: ['altura de capa límite y lluvia', 'REDMET no la mide'] },
      { id: 'n_firms', label: 'NASA FIRMS', tags: ['incendios cercanos (episodio mayo 2019)'] },
      { id: 'n_cenapred', label: 'CENAPRED', tags: ['actividad del Popocatépetl'] },
      { id: 'n_modis', label: 'MODIS / Sentinel-5P', tags: ['aerosoles satelitales'] } ] } ] },

  { id: 'eda', label: 'Análisis exploratorio', ac: '#3F86A3', sb: 'siguiente paso · entrega 12 de enero · solo 2 semanas de trabajo', kids: [
    { id: 'e_falt', label: 'Valores faltantes', tags: ['% por estación', 'tamaño de hueco'] },
    { id: 'e_idx', label: 'MCAR · MAR · MNAR', tags: ['prueba de Little', 'regresión logística del indicador de faltante'] },
    { id: 'e_cont', label: 'Correlación entre contaminantes', tags: ['PM10 · PM2.5 · SO₂ · NO₂ · CO'] },
    { id: 'e_meteo', label: 'Correlación con meteorología', tags: ['temperatura · humedad · viento · presión'] },
    { id: 'e_est', label: 'Dependencia entre estaciones', tags: ['correlación contra distancia', 'grafo'] },
    { id: 'e_acf', label: 'Autocorrelación en el tiempo', tags: ['ACF · PACF', 'ciclos diario, semanal y anual'] } ] },

  { id: 'aprender', label: 'Cosas que tenemos que aprender', ac: '#B84A78', sb: 'Teoría ML / Deep Learning · Teoría estadística · Herramientas', kids: [
    { id: 'tml', label: 'Teoría ML / Deep Learning', kids: [
      { id: 'a_ann', label: 'Red neuronal artificial', tags: ['modelos'] },
      { id: 'a_rnn', label: 'Elman · LSTM · GRU', tags: ['estructura 50-250-1'] },
      { id: 'a_mice', label: 'MICE', tags: ['imputación'] },
      { id: 'a_grin', label: 'GRIN', tags: ['imputación'] } ] },
    { id: 'test', label: 'Teoría estadística', kids: [
      { id: 'a_multi', label: 'Análisis estadístico multivariado', tags: [] },
      { id: 'a_acf', label: 'ACF · PACF', tags: ['series de tiempo'] },
      { id: 'a_pruebas', label: 'MCAR · MAR · MNAR', tags: ['pruebas de faltantes'] } ] },
    { id: 'herr', label: 'Herramientas', kids: [
      { id: 'a_datos', label: 'Datos', tags: ['pandas', 'construir la base de datos'] },
      { id: 'a_est', label: 'Estadística', tags: ['statsmodels · scikit-learn'] },
      { id: 'a_dl', label: 'Deep Learning', tags: ['PyTorch · PyTorch Geometric', 'Torch Spatiotemporal (GRIN) · PyPOTS'] },
      { id: 'a_tda', label: 'TDA (opcional)', tags: ['giotto-tda', 'episodios extremos'] } ] } ] },
];

/* Timetable: quién hace qué y qué entregamos el 12 de enero */
window.PLAN = {
  cats: [
    { id: 'apr', label: 'Aprender', when: '15–19 dic', col: '#7D5BA6' },
    { id: 'bd', label: 'Base de datos', when: '', col: '#1E5AA0' },
    { id: 'nb', label: 'Notebooks', when: '4–9 ene', col: '#4D8A45' },
    { id: 'doc', label: 'Documentos', when: '', col: '#C65A3A' } ],
  people: [
    { n: 'Mateo', col: '#C65A3A',
      apr: [['PyTorch Geometric, Torch Spatiotemporal (GRIN)']],
      bd: [['Limpiar RAMA', '15–19 dic'], ['Tabla maestra estación × hora, con Fernando', '4–6 ene']],
      nb: [['<b>01_construccion_base</b> (con Fernando)'], ['<b>05_estaciones</b>: correlación vs. distancia, grafo']],
      doc: [['Propuesta y references.bib']] },
    { n: 'Fernando', col: '#4D8A45',
      apr: [['APIs de ERA5 y NASA FIRMS'], ['Series horarias en pandas']],
      bd: [['REDMET', '15–19 dic'], ['Metadatos y calendario', '4–6 ene'], ['ERA5 y FIRMS si da tiempo', '7–9 ene']],
      nb: [['<b>01_construccion_base</b> (con Mateo)']],
      doc: [['Diccionario de datos']] },
    { n: 'Biniza', col: '#7D5BA6',
      apr: [['MICE, EM, prueba de Little'], ['PyPOTS']],
      bd: null,
      nb: [['<b>02_faltantes</b>: % por estación, tamaño de hueco, MCAR/MAR']],
      doc: [['Sección de faltantes del reporte']] },
    { n: 'Ian', col: '#1E5AA0',
      apr: [['Estadística multivariada'], ['ACF/PACF en statsmodels']],
      bd: null,
      nb: [['<b>03_correlaciones</b>: entre contaminantes y con meteorología']],
      doc: [['Coordina el reporte del EDA', '9–11 ene']] },
    { n: 'Miguel', col: '#D9950F',
      apr: [['Elman, LSTM, GRU en PyTorch']],
      bd: null,
      nb: [['<b>04_series_tiempo</b>: ACF, PACF, ciclos diario/semanal/anual']],
      doc: [['Sección de series de tiempo del reporte']] } ],
};
