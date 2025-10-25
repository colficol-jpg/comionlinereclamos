# ComiOnline - Reclamos Acreditados (Next.js)

Proyecto minimal listo para desplegar en GitHub y Zeabur.

## Características
- Next.js (Pages Router)
- TailwindCSS
- UI tipo app móvil
- Calculadora de crédito integrada
- Registro de reclamos en LocalStorage
- Endpoint placeholder para integrar **Bold** (proveedor de pagos)

## Deploy en Zeabur
1. Subir repo a GitHub.
2. Conectar repo en Zeabur.
3. Configurar variables de entorno en Zeabur:
   - BOLD_API_KEY (no incluir en repo)
   - NEXT_PUBLIC_BOLD_KEY (si aplica)
4. Zeabur ejecutará `npm install` y `npm run build`.

## Notas sobre pagos
NO se guardan números de tarjeta ni CVV en el servidor ni en LocalStorage.
El proyecto incluye un endpoint `/api/create-bold-session.js` como ejemplo que debe ser adaptado con las credenciales de Bold según su documentación.

