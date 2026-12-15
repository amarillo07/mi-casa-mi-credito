# Mi casa, mi crédito

Calculadora hipotecaria de México que se instala en Android y iPhone y funciona sin internet. Compara créditos para comprar casa, comprar terreno, terreno + obra o solo construir, calcula planos, permisos y supervisión de un arquitecto, guarda cotizaciones y las exporta en PDF.

## Instalar

- **Android (Chrome):** abre la página y toca **Instalar app**.
- **iPhone (Safari):** Compartir → **Agregar a inicio**.

## Privacidad

Las cotizaciones se guardan solo en el celular. Este repositorio no recibe ni contiene datos personales.

## Arquitecto y permisos

Los valores iniciales son puntos medios de guías de precios de 2026 y se cambian en la app: planos $600/m², estudios $30,000, DRO $120/m², licencia $150/m² y supervisión 4% de la obra. Están en `INICIO`, dentro de `fuente/engine.js`.

## Actualizar tasas

1. Edita `fuente/data.js` y cambia la fecha `REV`.
2. Ejecuta `pip install fonttools` (solo la primera vez) y `python3 construir.py`.
3. Sube los cambios. Los celulares toman la versión nueva la siguiente vez que la app se abra con internet y se vuelva a abrir.

Los datos son los que publican los bancos en la fecha indicada en la app. Es una simulación, no una oferta ni asesoría financiera.

Usa jsPDF (MIT) y la tipografía Urbanist (OFL). Sus licencias están en `fuente/lib`.
