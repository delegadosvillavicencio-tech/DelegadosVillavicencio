DELEGADOS VILLAVICENCIO — 5.8.2

Web/PWA:
- index.html carga la aplicación desde src/ y los estilos compilados desde dist/output.css.
- Ejecutar npm install y npm run build antes del despliegue. Vercel ejecuta el build configurado en vercel.json.
- src/config.js contiene la URL del proyecto y la clave SUPABASE_PUBLISHABLE_KEY pública. No colocar una clave secret/service_role en el frontend. Si falta una de las dos credenciales, la app usa almacenamiento local de demostración.
- La autenticación usa Supabase Auth con el alias DNI@delegados.local y la contraseña; las contraseñas las gestiona Auth, no app_users. Desactivar la confirmación por correo porque el dominio interno no recibe mensajes. La cuenta queda inactiva hasta que la habilite administración.
- supabase/migrations/202612010001_auth_rls.sql agrega user_id, las RPC de Auth/administración y las políticas RLS. Ejecutar y verificar esta migración en Supabase antes de desplegar esta versión de la app.
- Roles de la interfaz: `Delegado`, `Comisión Directiva` y `Administrador`. También se reconoce `Admin` para el alta inicial. La vista pública lee news, meetings y docs; claims, proposals, meeting_notes y notifications se consultan con sesión. La app no consulta salary_periods actualmente: la escala se define en src/model.js.
- Para iniciar el padrón: registrar la cuenta administradora desde la app y luego, desde SQL Editor, habilitarla con `UPDATE public.app_users SET role = 'Admin', active = true WHERE dni = 'DNI';`. Verificar la identidad antes de habilitar cuentas. Los alias internos no reciben correo ni permiten recuperación por email.

Formularios públicos de reclamos y propuestas:
- Reclamos: id, title, description, sector, priority, status, owner, authorName, anonymous, source, submissionType, createdAt, responsible, history y attachments.
- Propuestas: id, title, description, sector, support, status, owner, authorName, anonymous, source, submissionType, createdAt, endorsers, comments y attachments.
- Los datos de identidad son opcionales al elegir envío anónimo: anonymous=true, authorName=null y owner=null. Envíos con nombre desde visitantes no autenticados conservan authorName, pero owner=null; ese nombre no es una identidad verificada.
- El cliente envía actualmente estas propiedades en camelCase y los arreglos history, attachments, endorsers y comments como JSON. La migración usa nombres camelCase entrecomillados para mantener compatibilidad con PostgREST.
- Sin credenciales, los registros quedan únicamente en el almacenamiento local del dispositivo. Reclamos y propuestas se insertan en Supabase; algunas pantallas (reuniones, notas, documentos, perfiles, archivos y cambios de gestión) todavía se guardan localmente y necesitan sincronización aparte.

RLS y límites:
- La migración habilita lectura pública de news, meetings (solo columnas públicas) y docs; salary_periods queda disponible aunque la app actualmente usa sus datos locales. Reclamos/propuestas no tienen lectura pública.
- Admin (`Admin` o `Administrador`) tiene permisos completos. Perfiles activos leen su propio app_users; los roles activos leen reclamos/propuestas y notas, pueden crear reuniones y editar sus propios registros permitidos.
- El cliente no es una frontera de seguridad. Verificar las políticas en Supabase antes de poner la integración en producción; el alta pública queda pendiente hasta que administración compruebe la identidad y active la cuenta.
- Los envíos públicos limitan tipos, longitudes, arreglos y tamaño de adjuntos JSON; RLS no limita frecuencia por IP. Antes de promover el formulario a producción, añadir anti-spam y migrar archivos a Storage privado.

Adjuntos:
- Actualmente se leen como datos locales/base64 y se guardan junto al registro en attachments; esto no es almacenamiento compartido apropiado para producción.
- Para Supabase, migrar los bytes a un bucket privado de Storage y guardar en attachments solo ruta del objeto y metadatos (nombre, MIME, tamaño y autor). Vincular las rutas al ID del reclamo/propuesta.
- No habilitar lectura pública del bucket. Diseñar políticas de carga y lectura para que visitantes solo puedan adjuntar durante un envío válido, y delegados activos/administradores puedan consultar archivos. Restringir tipos y tamaños en el servidor; para cargas anónimas, preferir una Edge Function o URL firmada de corta duración.

Android:
- android/ contiene el proyecto para abrir en Android Studio y generar el APK.
- Los recursos web empaquetados viven en android/app/src/main/assets/www/ y deben mantenerse sincronizados con los archivos web de la raíz.
- MainActivity sirve los recursos mediante WebViewAssetLoader para permitir módulos ES y evitar cargar la app desde file://.

La referencia del logo institucional es el "Logo Final" publicado en el sitio oficial de SUTIAGA Filial Mendoza:
https://www.sutiagamendoza.com.ar/
El entorno actual no incluye Android SDK/Gradle, por lo que no se adjunta un APK compilado desde aquí.
