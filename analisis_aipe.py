"""Análisis descriptivo reproducible de Sisbén 2024, Aipe (Huila).
Ejecutar con Python 3: python analisis_aipe.py
Fuente: Gobernación del Huila, población Sisbén por zona y municipios (2024).
Los registros no son equivalentes a la población proyectada.
"""
from pathlib import Path
import csv

archivo = Path(__file__).with_name("aipe-sisben-2024.csv")
with archivo.open(encoding="utf-8", newline="") as f:
    registros = list(csv.DictReader(f))
total = sum(int(r["registros"]) for r in registros)
assert total == 20295, "Revisar la fuente y el total"
print(f"Aipe (41016) | Total registros: {total:,}")
for r in registros:
    n = int(r["registros"])
    porcentaje = 100 * n / total
    print(f"{r['zona']:18} {n:7,d}  {porcentaje:6.2f}%")
    assert abs(porcentaje - float(r["porcentaje"])) <= .01, "Verificar porcentaje"

# Ejercicio conceptual de corredor de 3 km (no georreferenciado).
longitud_m = 3000
for distancia_m in (25, 50, 100, 250):
    area_ha = longitud_m * (2 * distancia_m) / 10000
    print(f"Distancia lateral: {distancia_m} m | Franja rectangular: {area_ha:.1f} ha")
