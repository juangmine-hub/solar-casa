# Solar Casa
Bitácora web para operación fotovoltaica residencial. La aplicación no modifica el inversor y no contiene datos personales o mediciones preconfiguradas. El código se publica en GitHub Pages; los registros se almacenan en Supabase con políticas RLS por usuario.

## Configurar
1. Crea un proyecto Supabase dedicado y ejecuta una sola vez `supabase/schema.sql` en SQL Editor.
2. En Authentication, crea el usuario de la vivienda (correo y contraseña). Deshabilita el registro público si solo será usado por el propietario.
3. Abre el sitio, vincula la URL del proyecto y su clave **publicable** `sb_publishable_...`. Nunca uses service_role, secret key ni contraseña de la base de datos en el frontend. En cada dispositivo vincula el mismo proyecto e inicia sesión con el mismo usuario.
4. Registra la configuración real del inversor y las lecturas. Usa Exportar bitácora para el respaldo JSON.
5. Prueba la privacidad consultando sin iniciar sesión y, si procede, desde una segunda cuenta: no debe mostrar ni modificar filas ajenas.

## Desarrollo
`npm ci` → `npm run dev`; `npm run build` genera `docs/`. Publicar desde main /docs en Settings → Pages. Los datos son independientes del código. No subir respaldos, credenciales ni configuraciones personales a GitHub.

## Alcance
Muestras manuales, comparación descriptiva (no causal), recomendaciones de revisión, alarmas, decisiones y configuraciones. No hay integración con equipos, diagnóstico automático ni control remoto.
