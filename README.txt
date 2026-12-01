DELEGADOS VILLAVICENCIO — 5.8.2

Web/PWA:
- index.html carga la aplicación desde src/ y los estilos compilados desde dist/output.css.
- Ejecutar npm install y npm run build antes del despliegue. Vercel ejecuta el build configurado en vercel.json.
- src/config.js permite configurar SUPABASE_URL y SUPABASE_ANON_KEY. Mientras estén vacíos, se usa almacenamiento local de demostración, que no sincroniza usuarios ni contenido entre dispositivos.
- La integración de acceso espera las RPC login_user y register_user descritas en src/config.js. Antes de usar datos reales, implementar y verificar estas RPC y las políticas RLS de todas las tablas; la autorización del cliente no sustituye los controles del servidor.

Formularios públicos de reclamos y propuestas:
- Reclamos: id, title, description, sector, priority, status, owner, authorName, anonymous, source, submissionType, createdAt, responsible, history y attachments.
- Propuestas: id, title, description, sector, support, status, owner, authorName, anonymous, source, submissionType, createdAt, endorsers, comments y attachments.
- Los datos de identidad son opcionales al elegir envío anónimo: anonymous=true, authorName=null y owner=null. Envíos con nombre desde visitantes no autenticados conservan authorName, pero owner=null; ese nombre no es una identidad verificada.
- El cliente envía actualmente estas propiedades en camelCase y los arreglos history, attachments, endorsers y comments como JSON. Si las tablas usan snake_case, agregar un mapeo explícito en src/model.js antes de configurar Supabase.
- Sin credenciales, los registros quedan únicamente en el almacenamiento local del dispositivo. La interfaz mantiene las consultas y la gestión de reclamos/propuestas para delegados autenticados.

Políticas RLS requeridas antes de conectar Supabase:
- Habilitar RLS en claims y proposals. No crear políticas de SELECT para anon: la consulta debe quedar limitada a delegados activos y administradores.
- Permitir INSERT público solo para source='public_form' y el submissionType correspondiente a cada tabla. Validar en el servidor longitudes y campos permitidos; si anonymous=true, exigir authorName y owner nulos.
- Para envíos identificados de visitantes, permitir authorName con owner nulo y tratarlo como texto no verificado. Para usuarios autenticados, verificar que owner coincida con el DNI asociado a su JWT y con una cuenta app_users activa.
- Permitir SELECT a delegados activos y administradores mediante una función/política segura que compruebe app_users. Limitar UPDATE de los datos propios al propietario y reservar cambios de estado, asignación/responsable y gestión global a administradores; usar permisos por columna o RPC para impedir que el propietario altere campos administrativos o de identidad.
- Reservar DELETE para administradores. No conceder UPDATE ni DELETE a anon. Aplicar controles equivalentes a las tablas privadas relacionadas y no exponer app_users públicamente.
- El cliente no es una frontera de seguridad: las comprobaciones de permisos, estados, anonimato y límites deben repetirse en la base de datos/RPC.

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
