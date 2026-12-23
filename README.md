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
