# Isaac Córdoba | Portafolio de análisis espacial y de datos

Portafolio académico en desarrollo, centrado en Aipe, Huila (Colombia). Presenta una muestra de análisis territorial, visualización de datos y metodología ambiental.

## Sitio web

https://isacor-source.github.io/

## Qué contiene

- **Exploración espacial:** visor de cartografía oficial IGAC con selección de capas para vías, drenajes, bosques y curvas de nivel.
- **Análisis de datos:** distribución de registros Sisbén por zona, cálculo de porcentajes y CSV reproducible.
- **Proyecto ambiental:** ejercicio hipotético de corredor vial rural de 3 km. No corresponde a un eje georreferenciado ni constituye una evaluación ambiental concluida.

## Reproducibilidad

Ejecutar `python analisis_aipe.py` con Python 3 (sin dependencias externas).
El script lee `aipe-sisben-2024.csv` y valida el total y los porcentajes, además de calcular un área geométrica preliminar.

Para el visor, el servicio cartográfico externo debe estar disponible. Las visualizaciones y el cálculo de áreas funcionan sin él.

## Fuentes

- [DNP / DANE — Ficha municipal de Aipe, 2023](https://www.sirhuila.gov.co/wp-content/uploads/2023/Boletines/DNP/AIPE.pdf)
- [Gobernación de Huila — Población Sisbén por zona, 2024](https://www.sirhuila.gov.co/media/ZbRepository/ZbFiles/2026/2/2a4ae4c5f99f47b889d7f2be746eae48.pdf)
- [IGAC — Cartografía básica de Aipe 1:10.000, 2023](https://mapas.igac.gov.co/server/rest/services/carto/carto10000aipe41016/MapServer)

Los registros Sisbén son datos administrativos, no estimaciones del total de habitantes.

## Estructura

- `index.html`, `style.css`, `app.js`: interfaz web.
- `aipe-sisben-2024.csv`: datos agregados.
- `analisis_aipe.py`: ejemplo reproducible.

## Caso de teledetección: áreas potencialmente quemadas

[Estudio de incendios de Aipe](https://isacor-source.github.io/incendios-aipe.html): script de Google Earth Engine aportado por Isaac Córdoba. Integra VIIRS NOAA-20 (FRP > 10 MW), buffers de 2 km, Sentinel-2, dNBR > 0,40 y exclusión de agua mediante NDWI > 0,10. La versión pública reemplaza la ruta privada de municipios por un parámetro, ajusta fechas finales exclusivas y emplea clipToCollection. No se ejecutó en GEE ni se validaron resultados cartográficos al publicar.

- `incendios-aipe.html`: ficha del proyecto y calculadora educativa de dNBR.
- `gee-incendios-aipe.js`: código adaptado para compartir.
- `incendios.js`: interacción ilustrativa; no ejecuta Earth Engine.

La portada muestra una animación conceptual de las doce etapas cartográficas del estudio. No representa capas georreferenciadas ni resultados observados; se sustituirá por las exportaciones originales cuando estén disponibles.
