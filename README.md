# Mi casa, mi crédito

Calculadora hipotecaria de México que se instala en Android y iPhone y funciona sin internet. Compara créditos para comprar casa, comprar terreno, terreno + obra o solo construir, guarda cotizaciones y las exporta en PDF.

## Instalar

- **Android (Chrome):** abre la página y toca **Instalar app**.
- **iPhone (Safari):** Compartir → **Agregar a inicio**.

## Privacidad

Las cotizaciones se guardan solo en el celular. Este repositorio no recibe ni contiene datos personales.

## Actualizar tasas

1. Edita `fuente/data.js` y cambia la fecha `REV`.
2. Ejecuta `pip install fonttools` (solo la primera vez) y `python3 construir.py`.
3. Sube los cambios. Los celulares toman la versión nueva la siguiente vez que la app se abra con internet y se vuelva a abrir.

Los datos son los que publican los bancos en la fecha indicada en la app. Es una simulación, no una oferta ni asesoría financiera.

Usa jsPDF (MIT) y la tipografía Urbanist (OFL). Sus licencias están en `fuente/lib`.
