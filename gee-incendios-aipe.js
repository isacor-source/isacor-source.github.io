// Detección exploratoria de áreas potencialmente quemadas — Aipe, Huila.
// Metodología de Isaac Córdoba. Versión pública adaptada para reproducibilidad.
// Antes de ejecutar: sustituir la ruta por un asset municipal accesible.
// Ajustes de esta versión: fechas finales exclusivas y clipToCollection.
// No se ejecutó ni se validó en Earth Engine al preparar el portafolio.

var municipios = ee.FeatureCollection('REEMPLAZAR_CON_ASSET_MUNICIPAL');
var aipe = municipios.filter(ee.Filter.eq('MpNombre', 'Aipe'));
Map.centerObject(aipe, 10);
Map.addLayer(aipe, {color: 'green'}, 'Aipe');

// VIIRS NOAA-20: máximo FRP por píxel, septiembre de 2024.
var fires2024 = ee.ImageCollection('NASA/LANCE/NOAA20_VIIRS/C2')
  .filterDate('2024-09-01', '2024-10-01')
  .filterBounds(aipe);
var frp2024 = fires2024.select('frp').max();
Map.addLayer(frp2024.clipToCollection(aipe), {
  min: 0, max: 50, palette: ['black', 'yellow', 'orange', 'red']
}, 'FRP Sept 2024');

// Focos candidatos: FRP > 10 MW; vectorización de máscara a 375 m.
var hotspotMask = frp2024.gt(10);
Map.addLayer(hotspotMask.selfMask().clipToCollection(aipe),
  {palette: ['red']}, 'Hotspots fuertes');
var vectors = hotspotMask.selfMask().reduceToVectors({
  geometry: aipe.geometry(),
  scale: 375,
  geometryType: 'polygon',
  eightConnected: true,
  maxPixels: 1e13
});
var buffer = vectors.map(function(f) { return f.buffer(2000); });
Map.addLayer(buffer, {color: 'cyan'}, 'Zona candidata');
Map.addLayer(vectors, {color: 'white'}, 'Vectores Hotspots');

// Sentinel-2 pre/post: el filtro de nubosidad es de escena,
// no una máscara de nubes por píxel (mejora pendiente).
var s2_before_col = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(buffer.geometry())
  .filterDate('2024-09-01', '2024-09-16')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 60));
var s2_after_col = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(buffer.geometry())
  .filterDate('2024-09-20', '2024-10-01')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 60));
print('Sentinel BEFORE colección:', s2_before_col);
print('Sentinel AFTER colección:', s2_after_col);
var s2_before = s2_before_col.mosaic();
var s2_after = s2_after_col.mosaic();

var rgb = {bands: ['B4', 'B3', 'B2'], min: 0, max: 3000};
Map.addLayer(s2_before.clipToCollection(buffer), rgb, 'Sentinel BEFORE');
Map.addLayer(s2_after.clipToCollection(buffer), rgb, 'Sentinel AFTER');
Map.addLayer(s2_after.clipToCollection(buffer), {
  bands: ['B12', 'B8', 'B4'], min: 0, max: 4000
}, 'SWIR AFTER');

// NBR = (NIR - SWIR2)/(NIR + SWIR2).
var nbr_before = s2_before.normalizedDifference(['B8', 'B12']).rename('NBR_before');
var nbr_after = s2_after.normalizedDifference(['B8', 'B12']).rename('NBR_after');
var dnbr = nbr_before.subtract(nbr_after).rename('dNBR');
Map.addLayer(dnbr.clipToCollection(buffer), {
  min: -0.2, max: 0.8,
  palette: ['white', 'yellow', 'orange', 'red', 'darkred']
}, 'dNBR');

// Umbral exploratorio; no equivale a una clasificación validada.
var burned = dnbr.gt(0.40);
Map.addLayer(burned.selfMask().clipToCollection(buffer),
  {palette: ['red']}, 'Burned Area');
print('Hotspots:', vectors);
print('Buffers:', buffer);

// Exclusión exploratoria de cuerpos de agua mediante NDWI posterior.
var ndwi = s2_after.normalizedDifference(['B3', 'B8']);
var waterMask = ndwi.gt(0.1);
var burned_clean = burned.updateMask(waterMask.not());
Map.addLayer(burned_clean.selfMask().clipToCollection(buffer),
  {palette: ['red']}, 'Burned Area Clean');

// Pendiente: verificar fechas reales de ocurrencia, colecciones no vacías,
// máscara de nubes/sombras, escala de 20 m para B12, validación de umbrales,
// áreas y recorte municipal si se desea reportar exclusivamente Aipe.
// NASA FIRMS: https://www.earthdata.nasa.gov/data/tools/firms
