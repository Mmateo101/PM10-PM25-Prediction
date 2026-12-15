/* Content of the deck. Concepts only: the presenter explains, the slide names.
   tags = papers or details the survey names under that concept (shown only while the card is in focus). */
/* Muted, natural palettes. Each section has a painted scene (bg.js) and a card treatment that sits on it.
   ac = accent (used sparingly: numbers, rules, one stroke in each drawing). */
window.PAL = {
  data: { scene: 'night',   ac: '#2F7FB0', fg: '#f3eee3', card: 'rgba(14,18,32,.58)',   line: 'rgba(243,238,227,.16)' },
  pre:  { scene: 'fog',     ac: '#F2B035', fg: '#20261f', card: 'rgba(238,236,224,.70)', line: 'rgba(32,38,31,.16)', light: true, ac2: '#d9a26a' },
  pat:  { scene: 'embers',  ac: '#E85D3F', fg: '#f6e9e1', card: 'rgba(26,16,24,.60)',   line: 'rgba(246,233,225,.16)' },
  inf:  { scene: 'topo',    ac: '#4FB59A', fg: '#2b2620', card: 'rgba(250,245,233,.78)', line: 'rgba(60,40,20,.18)', light: true, ac2: '#e0885a' },
  fc:   { scene: 'storm',   ac: '#6B4E8E', fg: '#eef1ec', card: 'rgba(16,21,23,.60)',   line: 'rgba(238,241,236,.15)' },
  ds:   { scene: 'archive', ac: '#9C83BD', fg: '#f4ead8', card: 'rgba(24,16,11,.62)',   line: 'rgba(244,234,216,.15)' },
  ch:   { scene: 'dawn',    ac: '#F28B6E', fg: '#fff4e6', card: 'rgba(40,24,38,.55)',   line: 'rgba(255,244,230,.18)' },
};

window.TREE = [
  { id: 'data', label: 'Data Acquisition', icon: 'antenna', pal: 'data', kids: [
    { id: 'pollut', label: 'Air Pollutants', icon: 'pm', kids: [
      { id: 'pm', label: 'Particulate Matter', icon: 'pm', tags: ['PM2.5', 'PM10', 'aerosols'] },
      { id: 'gas', label: 'Gaseous Pollutants', icon: 'gas', tags: ['O₃', 'NO₂', 'CO', 'SO₂', 'VOCs'] },
      { id: 'aqi', label: 'Air Quality Index', icon: 'aqi', tags: ['AQI', 'varies by country'] } ] },
    { id: 'trad', label: 'Traditional Measurement', icon: 'station', kids: [
      { id: 'stations', label: 'Monitoring Stations', icon: 'station', tags: ['accurate', 'sparse', 'expensive'] },
      { id: 'lowcost', label: 'Low-Cost Sensors', icon: 'lowcost', tags: ['< $500', 'light poles', 'trams', 'need re-calibration'] } ] },
    { id: 'crowd', label: 'Mobile Crowd Sensing', icon: 'phone', kids: [
      { id: 'phones', label: 'Smartphones', icon: 'phone', tags: ['Third-Eye', 'photos → CNN'] },
      { id: 'bikes', label: 'Shared Bikes', icon: 'bike', tags: ['UbiAir', 'incentives'] },
      { id: 'social', label: 'Social Sensors', icon: 'social', tags: ['geotagged tweets', 'photos'] } ] },
    { id: 'srs', label: 'Satellite Remote Sensing', icon: 'satellite', kids: [
      { id: 'spectral', label: 'Spectral Imaging', icon: 'satellite', tags: ['global scale', 'clouds interfere'] },
      { id: 'aod', label: 'Aerosol Optical Depth', icon: 'aod', tags: ['AOD', 'PM inversion'] } ] } ] },

  { id: 'pre', label: 'Data Pre-processing', icon: 'gear', pal: 'pre', kids: [
    { id: 'calib', label: 'Sensor Calibration', icon: 'target', kids: [
      { id: 'regcal', label: 'Regression Mapping', icon: 'regress', tags: ['temperature', 'humidity', 'wind'] },
      { id: 's2p', label: 'Sequence-to-Point', icon: 'seq2pt', tags: ['AirNet', 'dual encoder'] } ] },
    { id: 'impute', label: 'Missing Data Imputation', icon: 'puzzle', kids: [
      { id: 'interp', label: 'Interpolation', icon: 'interp', tags: ['linear regression'] },
      { id: 'mview', label: 'Multi-View Learning', icon: 'multiview', tags: ['global + local', 'Yi et al.'] },
      { id: 'birnn', label: 'Bidirectional RNN', icon: 'birnn', tags: ['BRITS'] },
      { id: 'gan', label: 'Adversarial Learning', icon: 'gan', tags: ['GAN'] },
      { id: 'gnnimp', label: 'Graph Neural Network', icon: 'gnn', tags: ['GRIN'] },
      { id: 'spin', label: 'Attention', icon: 'attn', tags: ['SPIN', 'no error propagation'] } ] },
    { id: 'transf', label: 'Data Transformation', icon: 'cube', kids: [
      { id: 'seq', label: 'Sequence', icon: 'sequence', tags: ['one location'] },
      { id: 'mat', label: 'Matrix', icon: 'matrix', tags: ['location × time'] },
      { id: 'ten', label: 'Tensor', icon: 'tensor', tags: ['location × time × pollutant'] },
      { id: 'gph', label: 'Graph', icon: 'graph', tags: ['nodes = locations', 'edges = relations'] } ] } ] },

  { id: 'pat', label: 'Pollution Pattern Mining', icon: 'magnifier', pal: 'pat', kids: [
    { id: 'hot', label: 'Hotspot Patterns', icon: 'hotspot', kids: [
      { id: 'fsm', label: 'Frequent Subgraph Mining', icon: 'fsm', tags: ['Li et al.', 'PM2.5 sources'] },
      { id: 'mshift', label: 'Mean Shift Clustering', icon: 'meanshift', tags: ['mobile sensing', 'local spikes'] },
      { id: 'rfhot', label: 'Random Forest', icon: 'rf', tags: ['POI features', 'unseen cities'] } ] },
    { id: 'prop', label: 'Propagation Patterns', icon: 'wind', kids: [
      { id: 'causal', label: 'Causality Graphs', icon: 'causal', tags: ['geo-distributed sensors'] },
      { id: 'bayes', label: 'Bayesian Network', icon: 'bayes', tags: ['pg-Causality', 'meteorology'] },
      { id: 'cascade', label: 'Cascading Network Inference', icon: 'cascade', tags: ['visual analytics', 'Deng et al.'] } ] },
    { id: 'coevo', label: 'Co-Evolving Patterns', icon: 'sync', kids: [
      { id: 'wavelet', label: 'Wavelet Transform', icon: 'wavelet', tags: ['evolving intervals'] },
      { id: 'tsclust', label: 'Time-Series Clustering', icon: 'tsclust', tags: ['dynamic zones'] },
      { id: 'ptree', label: 'Pattern Tree', icon: 'ptree', tags: ['spatial constraint'] } ] } ] },

  { id: 'inf', label: 'Air Quality Inference', icon: 'infer', pal: 'inf', kids: [
    { id: 'sreg', label: 'Spatial Regression', icon: 'pin', kids: [
      { id: 'idw', label: 'Inverse Distance Weighting', icon: 'idw', tags: ['IDW'] },
      { id: 'kriging', label: 'Ordinary Kriging', icon: 'kriging', tags: ['min. variance'] },
      { id: 'lur', label: 'Land-Use Regression', icon: 'lur', tags: ['GAM', '989 models', 'OpenStreetMap'] },
      { id: 'gproc', label: 'Gaussian Process', icon: 'gp', tags: ['non-stationary', 'periodic kernel'] } ] },
    { id: 'slr', label: 'Sparse & Low-Rank', icon: 'sparse', kids: [
      { id: 'cs', label: 'Compressive Sensing', icon: 'cs', tags: ['UbiAir', 'sparse Bayesian'] },
      { id: 'mc', label: 'Matrix Completion', icon: 'mc', tags: ['SVD', 'taxi GPS', 'context matrices'] },
      { id: 'td', label: 'Tensor Decomposition', icon: 'td', tags: ['Tucker', 'CP', 'satellite + ground'] } ] },
    { id: 'ssl', label: 'Semi-Supervised Learning', icon: 'ssl', kids: [
      { id: 'cotrain', label: 'Co-Training', icon: 'cotrain', tags: ['U-Air', 'ANN + CRF', 'Semi-EP'] },
      { id: 'lprop', label: 'Label Propagation', icon: 'labelprop', tags: ['AQInf', 'affinity graph'] },
      { id: 'creg', label: 'Consistency Regularization', icon: 'consreg', tags: ['smoothness', 'mean teacher'] } ] },
    { id: 'dlinf', label: 'Deep Learning', icon: 'nn', kids: [
      { id: 'ae', label: 'Deep Auto-Encoder', icon: 'ae', tags: ['ConvRNN', 'weather-aware'] },
      { id: 'attinf', label: 'Attention Network', icon: 'attn', tags: ['ADAIN', 'FNN + RNN'] },
      { id: 'mcam', label: 'Graph Convolution', icon: 'gcn', tags: ['MCAM', 'static + dynamic'] } ] } ] },

  { id: 'fc', label: 'Air Quality Forecasting', icon: 'forecast', pal: 'fc', kids: [
    { id: 'temp', label: 'Temporal Modeling', icon: 'clock', kids: [
      { id: 'linreg', label: 'Linear Regression', icon: 'linreg', tags: ['one model per horizon'] },
      { id: 'tcn', label: 'Temporal Convolution', icon: 'tcn', tags: ['dilated', 'causal'] },
      { id: 'lstm', label: 'LSTM / GRU', icon: 'rnn', tags: ['encoder-decoder', 'MGED-Net', 'Bayesian RNN', 'CGF'] },
      { id: 'tattn', label: 'Temporal Attention', icon: 'tattn', tags: ['EvaNet', 'extreme values'] } ] },
    { id: 'spat', label: 'Spatial Modeling', icon: 'map', kids: [
      { id: 'feat', label: 'Feature-Based', icon: 'feature', tags: ['24 regions', 'DeepAir'] },
      { id: 'attsp', label: 'Attention-Based', icon: 'attnsp', tags: ['GeoMAN', 'AirFormer'] },
      { id: 'gcons', label: 'Graph Construction', icon: 'graphcons', tags: ['distance', 'similarity', 'time-evolving'] },
      { id: 'mpass', label: 'Message Passing', icon: 'mp', tags: ['space-then-time', 'space-and-time', 'GAGNN'] } ] },
    { id: 'ens', label: 'Hybrid Ensemble', icon: 'merge', kids: [
      { id: 'linens', label: 'Linear Ensemble', icon: 'linens', tags: ['GBDT + DNN + GRU'] },
      { id: 'adens', label: 'Data-Adaptive Ensemble', icon: 'adaptive', tags: ['decision tree', 'weather-aware'] } ] } ] },

  { id: 'ds', label: 'Public Datasets', icon: 'db', pal: 'ds', band: true, batch: true, kids: [
    'OpenSense', 'Grid-PM2.5', 'UrbanAir', 'KDD CUP 2018', 'AQ-India', 'KnowAir', 'EPA AQS', 'OpenAQ', 'WAQI', 'CAMS', 'CityAir', 'AirNet'
  ].map((n, i) => ({ id: 'ds' + i, label: n, mini: true })) },

  { id: 'ch', label: 'Open Challenges', icon: 'flag', pal: 'ch', band: true, kids: [
    { id: 'mm', label: 'Multimodal Data', icon: 'multimodal', tags: ['satellite', 'sensors', 'social media'] },
    { id: 'phys', label: 'Physical Laws', icon: 'physics', tags: ['Gaussian plume', 'street canyon'] },
    { id: 'unc', label: 'Uncertainty', icon: 'uncert', tags: ['confidence intervals'] },
    { id: 'interp7', label: 'Interpretability', icon: 'interpret', tags: ['causal effects'] },
    { id: 'dec', label: 'Decision-Making', icon: 'decision', tags: ['reinforcement learning', 'DeepThermal', 'interventions'] } ] },
];

window.WHERE = [
  { y: '2023', n: 'AirFormer', d: 'Transformers a escala nacional: 1,085 estaciones', icon: 'attnsp', url: 'https://github.com/yoshall/airformer' },
  { y: '2023', n: 'NASA TEMPO', d: 'NO₂ y O₃ cada hora desde órbita geoestacionaria', icon: 'satellite', url: 'https://tempo.si.edu/' },
  { y: '2024', n: 'AirPhyNet', d: 'Difusión + advección dentro de la red neuronal', icon: 'physics', url: 'https://arxiv.org/abs/2402.03784' },
  { y: '2024', n: 'Diffusion Models', d: 'Pronóstico probabilístico con incertidumbre', icon: 'uncert', url: 'https://consensus.app/papers/details/w:8dc85719-920a-48ec-85b0-402aa4d0a01a/' },
  { y: '2025', n: 'AirRadar', d: 'Inferencia nacional en zonas sin estaciones', icon: 'infer', url: 'https://arxiv.org/abs/2501.13141' },
  { y: '2025', n: 'Microsoft Aurora', d: 'Modelo fundacional del sistema Tierra: contaminación global a 5 días en < 1 minuto', icon: 'satellite', url: 'https://www.microsoft.com/en-us/research/project/aurora-forecasting/', star: true },
  { y: '2025', n: 'LLMs: AirGPT · GPT4AP', d: 'Modelos de lenguaje que analizan y pronostican', icon: 'social', url: 'https://arxiv.org/abs/2603.29974' },
  { y: '2026', n: 'TopoFlow', d: 'Vision transformer con relieve y viento', icon: 'wind', url: 'https://consensus.app/papers/details/w:5ebb4a44-0705-4f8f-847e-e6e426787042/' },
  { y: '2026', n: 'ECMWF AIFS-COMPO', d: 'IA de composición atmosférica a 10 días', icon: 'forecast', url: 'https://www.ecmwf.int/node/38405' },
];
