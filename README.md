# Práctica 5.3 — Pruebas de Performance con k6 sobre PokéAPI

## 1. Objetivo y alcance
Evaluar el comportamiento, tiempos de respuesta, volumen de solicitudes, porcentaje de errores y estabilidad básica de **PokéAPI** (`https://pokeapi.co/api/v2/pokemon/ditto` y `https://pokeapi.co/api/v2/pokemon?limit=20&offset=0`) bajo carga progresiva utilizando **k6** (`v2.4.0`) desde Windows PowerShell.

## 2. Configuración de la prueba (`tests/pokeapi-load.js`)
* **Escenario:** `default` con escalado de usuarios virtuales (`VUs`) en 3 etapas durante `1m0s` (`15s` hasta `5 VUs`, `30s` hasta `15 VUs`, `15s` hasta `0 VUs`), alcanzando un máximo de `15 VUs`.
* **Validaciones (`checks`):**
  * Estado HTTP `200` en `GET /pokemon/ditto`.
  * Presencia de `"ditto"` en el cuerpo de respuesta.
  * Estado HTTP `200` en `GET /pokemon?limit=20&offset=0`.
* **Umbrales (`thresholds`):**
  * `http_req_duration`: `p(95)<1500` ms.
  * `http_req_failed`: `rate<0.01` (`< 1%`).

## 3. Ejecución
```powershell
k6 run --out json=reports/k6-results.json tests/pokeapi-load.js
```

## 4. Resultados obtenidos

| Métrica | Valor obtenido | Umbral / Referencia | Estado |
| :--- | :--- | :--- | :--- |
| **Usuarios virtuales máx. (`vus_max`)** | `15 VUs` (`min=1`, `max=15`) | `15 VUs` pico | Cumplido |
| **Iteraciones completadas** | `409` (`6.73/s`, `0` interrumpidas) | Sin interrupciones | Cumplido |
| **Solicitudes HTTP totales (`http_reqs`)** | `818` (`13.46/s`) | Carga sostenida | Cumplido |
| **Duración HTTP promedio (`avg`)** | `48.91 ms` | Referencia interna | Estable |
| **Duración HTTP mínima / mediana (`min` / `med`)** | `30.35 ms` / `49.05 ms` | Referencia interna | Estable |
| **Percentil 90 / Percentil 95 (`p(90)` / `p(95)`)** | `56.21 ms` / `58.82 ms` | `p(95) < 1500 ms` | Cumplido |
| **Duración HTTP máxima (`max`)** | `80.78 ms` | Referencia interna | Estable |
| **Porcentaje de errores HTTP (`http_req_failed`)** | `0.00%` (`0` de `818`) | `< 1.00%` | Cumplido |
| **Validaciones exitosas (`checks`)** | `100.00%` (`1227` de `1227`) | `100%` esperado | Cumplido |
| **Tráfico de red (`data_received` / `data_sent`)** | `18 MB` (`289 kB/s`) / `126 kB` (`2.1 kB/s`) | — | Registrado |

## 5. Análisis breve de resultados
La API respondió de forma rápida y estable durante los `60.8s` totales de ejecución (`1m00.8s` incluyendo cierre): los tiempos de respuesta oscilaron entre `30.35 ms` y `80.78 ms`, con un promedio de `48.91 ms` y un percentil `p(95)` de `58.82 ms`. No se presentaron errores HTTP (`0.00%`) ni fallos en las `1227` comprobaciones ejecutadas en las `409` iteraciones (`818` solicitudes), confirmando estabilidad básica bajo la carga simulada.

## 6. Estructura del proyecto
* `README.md` — Documentación, métricas y análisis de la práctica.
* `tests/pokeapi-load.js` — Script de carga y umbrales en k6.
* `reports/k6-results.json` — Exportación de eventos y métricas en formato JSON.
* `evidencias/` — Capturas de pantalla de la ejecución en consola.

## 7. Autoría
* **Estudiante:** Hugo Sdarllin García Pérez
* **Matrícula:** 100492061
* **Carrera:** Licenciatura en Informática — UASD
* **Correo:** 100492061@est.uasd.edu.do
