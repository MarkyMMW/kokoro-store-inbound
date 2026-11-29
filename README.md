# Kokoro Store Perú · Sitio inbound

Requiere Node.js 24. Ejecutar desde la carpeta del proyecto.

```powershell
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1
```

La terminal indica la URL. El modo local guarda leads y correos de prueba en
SQLite, en `.kokoro-data/leads.sqlite`. El enlace de la pantalla de agradecimiento
permite comprobar la verificación y abrir el recurso sin enviar correo externo.
Para probar el build, ejecutar `npm.cmd run build` y `npm.cmd run preview`.

## Activar correo real

Configurar estas variables únicamente en el entorno del servidor. La integración
usa Mailchimp Transactional y requiere un remitente habilitado en esa cuenta.

- `KOKORO_PUBLIC_URL` URL HTTPS definitiva a la que apunta el correo.
- `KOKORO_FROM_EMAIL` remitente verificado.
- `MAILCHIMP_TRANSACTIONAL_KEY` clave del servicio.
- `KOKORO_DATA_DIR` ruta de almacenamiento persistente con acceso restringido.

La audiencia de Mailchimp Marketing y el envío de campañas requieren
configuración adicional. La base de SQLite guarda el origen, el recurso
solicitado y el estado de verificación. El correo transaccional entrega un
enlace individual que caduca a los siete días. Para despliegue público, usar un
servidor Node con almacenamiento persistente y revisar la configuración de
correo, el aviso de privacidad y los controles de abuso antes de habilitar
captación. Vite preview sirve para verificar la compilación en local.

## Identidad y producción

La portada usa una composición gráfica propia. La ficha de tienda se contrastó
con el perfil de Instagram. Las fotos y videos originales quedan pendientes de
incorporación. Los módulos de video están previstos en las páginas de provincia y
setup. Las guías del blog y la campaña se vinculan con las respectivas landings.
