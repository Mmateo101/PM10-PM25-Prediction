/* Contenido del deck (fuente: docs/presentacion/contenido.md). Solo nombres en pantalla: el presentador explica.
   tags = notas a mano bajo el concepto (solo mientras está en foco). short = nombre corto para el mapa general.
   sb = subtítulo manuscrito del lugar. q = pregunta completa (solo la sección de la pregunta). */
window.PAL = {
  hic:  { ac: '#E0861A' },
  prob: { ac: '#A8323E' },
  preg: { ac: '#2B4C7E' },
  obj:  { ac: '#5E6E2F' },
  var:  { ac: '#553257' },
  eda:  { ac: '#B0662C' },
  apr:  { ac: '#5F82B5' },
};

window.TEAM = {
  Mateo:    { c: '#2B4C7E', i: 'M' },
  Fernando: { c: '#5E6E2F', i: 'F' },
  Biniza:   { c: '#A8323E', i: 'B' },
  Ian:      { c: '#553257', i: 'I' },
  Miguel:   { c: '#E0861A', i: 'M' },
};

window.TREE = [
  { id: 'hic', label: '¿Qué hicimos estas semanas?', short: 'Qué hicimos', pal: 'hic', kids: [
    { id: 'org', label: 'Organización', short: 'Organización', kids: [
      { id: 'github', label: 'GitHub', tags: ['tareas', 'issues'] },
      { id: 'zotero', label: 'Zotero', tags: ['biblioteca de papers'] },
      { id: 'juntas', label: 'Juntas', tags: ['3 por semana'] } ] },
    { id: 'miguel', label: 'Miguel · modelos para la CDMX', short: 'Miguel · modelos', kids: [
      { id: 'ramirez', label: 'Ramírez-Montañez (2021)', tags: ['PM10 y PM2.5', 'RAMA 2005–2019'] },
      { id: 'rnn', label: 'Elman · LSTM · GRU', tags: ['la mejor: GRU'] } ] },
    { id: 'ian', label: 'Ian · entender los datos', short: 'Ian · datos', kids: [
      { id: 'estad', label: 'Análisis estadístico previo', tags: ['para justificar técnicas', 'PM10 en Monterrey (2010–2018)'] },
      { id: 'tda', label: 'Análisis topológico (TDA)', tags: ['episodios de alta contaminación', 'Malasia'] } ] },
    { id: 'biniza', label: 'Biniza · datos faltantes', short: 'Biniza · faltantes', kids: [
      { id: 'tipos', label: 'MCAR · MAR · MNAR', tags: ['¿por qué falta el dato?'] },
      { id: 'em', label: 'EM', tags: ['imputación clásica'] },
      { id: 'mice', label: 'MICE', tags: ['imputación clásica', 'varias pasadas'] } ] },
    { id: 'mateo', label: 'Mateo · grafos y GRIN', short: 'Mateo · grafos', kids: [
      { id: 'grafo', label: 'Estaciones como grafo', tags: ['nodos = estaciones', 'aristas por distancia o viento'] },
      { id: 'grin', label: 'GRIN', tags: ['grafos + redes recurrentes', 'Cini et al., ICLR 2022'] },
      { id: 'survey', label: 'Estado del arte', tags: ['survey: Machine Learning for Urban Air Quality Analytics'] } ] } ] },

  { id: 'prob', label: 'Problemáticas', short: 'Problemáticas', pal: 'prob', sb: 'qué le falta a lo que existe', plabel: 'Qué le falta a lo que existe', kids: [
    { id: 'pmod', label: 'Modelos', tags: ['solo historial de PM', 'sin clima', '¿a cuántas horas predice?'] },
    { id: 'pdat', label: 'Análisis de datos', tags: ['directo al modelo, sin análisis previo'] },
    { id: 'pfal', label: 'Datos faltantes', tags: ['no se revisa por qué faltan antes de imputar'] },
    { id: 'pgra', label: 'Grafos', tags: ['ni estaciones ni contaminantes juntos', 'sin GRIN en la CDMX'] },
    { id: 'paporte', label: 'En conjunto: nuestro aporte', tags: ['estadística + imputación con grafos + redes recurrentes', 'CDMX'] } ] },

  { id: 'preg', label: 'Pregunta de investigación', short: 'Pregunta', pal: 'preg', plabel: 'Tres fuentes que convergen en el hueco',
    q: '¿Cómo se pueden usar la <b style="color:#A8323E">correlación entre contaminantes</b> (PM10, PM2.5, SO₂, NO₂, CO), la <b style="color:#2B4C7E">dependencia entre estaciones</b> y la <b style="color:#C46F0E">autocorrelación en el tiempo</b> para elegir el <b>mejor método de imputación</b> de los datos faltantes de PM10 en la CDMX?',
    kids: [
    { id: 'cont', label: 'Correlación entre contaminantes', tags: ['PM10 · PM2.5 · SO₂ · NO₂ · CO'] },
    { id: 'estac', label: 'Dependencia entre estaciones', tags: ['los hilos vecinos se parecen'] },
    { id: 'tiempo', label: 'Autocorrelación en el tiempo', tags: ['el patrón se repite'] },
    { id: 'mejor', label: 'El mejor método de imputación', tags: ['para los huecos de PM10 en la CDMX'] } ] },

  { id: 'obj', label: 'Objetivos', short: 'Objetivos', pal: 'obj', sb: 'general + 4 específicos', plabel: 'General + 4 específicos', kids: [
    { id: 'ogen', label: 'General: la mejor imputación de PM10', tags: ['faltantes de PM10 de RAMA', 'base para predecir PM10 y PM2.5'] },
    { id: 'o1', label: '1 · Construir la base de datos', tags: ['tabla horaria estación × hora', 'RAMA + REDMET + externas', 'diccionario de datos', '12 ene'] },
    { id: 'o2', label: '2 · Análisis exploratorio', tags: ['% y tamaño de huecos', 'prueba MCAR/MAR', 'correlaciones', 'ACF/PACF', '12 ene'] },
    { id: 'o3', label: '3 · Elegir técnicas y arquitecturas', tags: ['complejidad creciente, justificada por el análisis'] },
    { id: 'o4', label: '4 · Evaluar', tags: ['ocultar datos reales con huecos realistas', 'MAE y RMSE por hueco, estación y temporada'] } ] },

  { id: 'var', label: 'Bases de datos y variables', short: 'Variables', pal: 'var', sb: 'cada variable explica cómo se forma, se acumula o se mueve el PM', kids: [
    { id: 'rama', label: 'RAMA · contaminantes', short: 'RAMA', kids: [
      { id: 'v_pm10', label: 'PM10', tags: ['la variable a imputar'] },
      { id: 'v_pm25', label: 'PM2.5', tags: ['fracción fina de PM10, la más correlacionada'] },
      { id: 'v_pmco', label: 'PMCO', tags: ['fracción gruesa: polvo y construcción'] },
      { id: 'v_no', label: 'NO₂ / NOX', tags: ['tráfico; forman nitratos (aerosol secundario)'] },
      { id: 'v_co', label: 'CO', tags: ['trazador de combustión, sube en horas pico'] },
      { id: 'v_so2', label: 'SO₂', tags: ['industria y Popocatépetl; forman sulfatos'] },
      { id: 'v_o3', label: 'O₃', tags: ['fotoquímica de la tarde, aerosol orgánico secundario'] } ] },
    { id: 'redmet', label: 'REDMET · meteorología', short: 'REDMET', kids: [
      { id: 'v_tmp', label: 'Temperatura (TMP)', tags: ['inversión térmica en mañanas frías atrapa partículas'] },
      { id: 'v_rh', label: 'Humedad relativa (RH)', tags: ['las partículas absorben agua y crecen; la lluvia las limpia'] },
      { id: 'v_wsp', label: 'Velocidad del viento (WSP)', tags: ['viento débil acumula; fuerte levanta polvo'] },
      { id: 'v_wdr', label: 'Dirección del viento (WDR)', tags: ['de qué estación a cuál viaja el aire: aristas del grafo'] },
      { id: 'v_pba', label: 'Presión (PBa)', tags: ['alta presión estabiliza la atmósfera (episodio mayo 2019)'] },
      { id: 'v_uv', label: 'Radiación UVA / UVB', tags: ['fotoquímica y crecimiento de la capa de mezcla'] } ] },
    { id: 'nuevas', label: 'Bases nuevas que proponemos', short: 'Bases nuevas', kids: [
      { id: 'b_meta', label: 'Metadatos de estaciones', tags: ['coordenadas y altitud → grafo por distancia', '12 ene'] },
      { id: 'b_cal', label: 'Calendario', tags: ['hora, día, festivos, fuegos artificiales, contingencias, Hoy No Circula', '12 ene'] },
      { id: 'b_era5', label: 'ERA5 (Copernicus)', tags: ['altura de capa límite y lluvia (REDMET no la mide)', '12 ene si da tiempo'] },
      { id: 'b_firms', label: 'NASA FIRMS', tags: ['incendios cercanos (episodio mayo 2019)', '12 ene si da tiempo'] },
      { id: 'b_cen', label: 'CENAPRED', tags: ['actividad del Popocatépetl', 'siguiente etapa'] },
      { id: 'b_sat', label: 'MODIS / Sentinel-5P', tags: ['aerosoles satelitales', 'siguiente etapa'] } ] } ] },

  { id: 'eda', label: 'Análisis exploratorio de datos', short: 'Exploratorio', pal: 'eda', sb: 'siguiente paso · 12 de enero · solo 2 semanas de trabajo', plabel: 'Siguiente paso · 12 de enero', kids: [
    { id: 'e_falt', label: 'Valores faltantes', tags: ['% por estación', 'tamaño de hueco'] },
    { id: 'e_mcar', label: 'Índices MCAR · MAR · MNAR', tags: ['prueba de Little', 'regresión logística del indicador de faltante'] },
    { id: 'e_cont', label: 'Correlaciones entre contaminantes', tags: ['PM10 · PM2.5 · SO₂ · NO₂ · CO'] },
    { id: 'e_met', label: 'Correlación con meteorología', tags: ['temperatura · humedad · viento · presión'] },
    { id: 'e_est', label: 'Dependencia entre estaciones', tags: ['correlación contra distancia', 'grafo'] },
    { id: 'e_acf', label: 'Autocorrelación en el tiempo', tags: ['ACF · PACF', 'ciclos diario, semanal y anual'] } ] },

  { id: 'apr', label: 'Cosas que tenemos que aprender', short: 'Aprender', pal: 'apr', kids: [
    { id: 'tml', label: 'Teoría ML / Deep Learning', short: 'ML / Deep Learning', kids: [
      { id: 'a_ann', label: 'Red neuronal artificial', tags: ['modelos'] },
      { id: 'a_rnn', label: 'Elman · LSTM · GRU', tags: ['estructura 50-250-1'] },
      { id: 'a_mice', label: 'MICE', tags: ['imputación'] },
      { id: 'a_grin', label: 'GRIN', tags: ['imputación'] } ] },
    { id: 'test', label: 'Teoría estadística', short: 'Estadística', kids: [
      { id: 'a_multi', label: 'Análisis estadístico multivariado', tags: [] },
      { id: 'a_acf', label: 'Series de tiempo: ACF · PACF', tags: [] },
      { id: 'a_pru', label: 'Pruebas MCAR · MAR · MNAR', tags: [] } ] },
    { id: 'herr', label: 'Herramientas', short: 'Herramientas', kids: [
      { id: 'a_dl', label: 'Deep Learning', tags: ['Keras · PyTorch · PyTorch Geometric · Torch Spatiotemporal · PyPOTS'] },
      { id: 'a_est', label: 'Estadística', tags: ['statsmodels · scikit-learn'] },
      { id: 'a_tda', label: 'TDA', tags: ['giotto-tda · persim · mogutda · ripser.py · gudhi'] } ] } ] },
];

/* Timetable: quién hace qué (las 4 categorías) y la entrega del 12 de enero. */
window.CATS = [
  { k: 'aprender', n: 'Aprender', w: '15–19 dic', c: '#5F82B5' },
  { k: 'base', n: 'Base de datos', w: '', c: '#553257' },
  { k: 'nb', n: 'Notebooks', w: '4–9 ene', c: '#5E6E2F' },
  { k: 'doc', n: 'Documentos', w: '', c: '#A8323E' },
];
window.PLAN = [
  { p: 'Mateo', aprender: 'PyTorch Geometric, Torch Spatiotemporal (GRIN)', base: 'Limpiar RAMA (15–19 dic) · tabla maestra estación × hora con Fernando (4–6 ene)', nb: '<code>01_construccion_base</code> (con Fernando) · <code>05_estaciones</code>: correlación vs. distancia, grafo', doc: 'Propuesta y <code>references.bib</code>' },
  { p: 'Fernando', aprender: 'APIs de ERA5 y NASA FIRMS · series horarias en pandas', base: 'REDMET (15–19 dic) · metadatos y calendario (4–6 ene) · ERA5 y FIRMS si da tiempo (7–9 ene)', nb: '<code>01_construccion_base</code> (con Mateo)', doc: 'Diccionario de datos' },
  { p: 'Biniza', aprender: 'MICE, EM, prueba de Little · PyPOTS', base: '—', nb: '<code>02_faltantes</code>: % por estación, tamaño de hueco, MCAR/MAR', doc: 'Sección de faltantes del reporte' },
  { p: 'Ian', aprender: 'Estadística multivariada · ACF/PACF en statsmodels', base: '—', nb: '<code>03_correlaciones</code>: entre contaminantes y con meteorología', doc: 'Coordina el reporte del EDA (9–11 ene)' },
  { p: 'Miguel', aprender: 'Elman, LSTM, GRU en PyTorch o Keras', base: '—', nb: '<code>04_series_tiempo</code>: ACF, PACF, ciclos diario/semanal/anual', doc: 'Sección de series de tiempo del reporte' },
];
/* La cinta hasta la entrega. Días contados desde el 15 de dic (0) hasta el 12 de ene (28).
   Ventanas: semana 1 = 15–19 dic · descanso = 20 dic–2 ene (sin trabajo) · semana 2 = 4–11 ene · entrega = 12 ene. */
window.VENTANAS = [
  { a: 0, b: 4, n: 'Semana 1', d: '15–19 dic', col: '#E0861A', col2: '#F8D99A' },
  { a: 5, b: 19, n: 'Descanso', d: '20 dic – 2 ene · sin trabajo', tipo: 'hilos' },
  { a: 20, b: 27, n: 'Semana 2', d: '4–11 ene', col: '#5E6E2F', col2: '#C9D39B' },
  { a: 28, b: 28, n: 'Entrega', d: '12 ene', col: '#A8323E', col2: '#EFB3B0' },
];
window.HITOS = [
  { a: 0, b: 4, n: 'Aprender', w: 'todos · 15–19 dic', col: '#5F82B5', col2: '#A9BFDD' },
  { a: 0, b: 4, n: 'Limpiar RAMA y REDMET', w: 'Mateo · Fernando · 15–19 dic', col: '#553257', col2: '#C3A5BE' },
  { a: 20, b: 22, n: 'Tabla maestra', w: 'lista el 6 de enero', col: '#553257', col2: '#C3A5BE' },
  { a: 20, b: 25, n: 'Notebooks 02–05', w: '4–9 ene · arrancan con RAMA limpia', col: '#5E6E2F', col2: '#C9D39B' },
  { a: 25, b: 27, n: 'Reporte del EDA', w: '9–11 ene', col: '#2B4C7E', col2: '#A9BFDD' },
];
