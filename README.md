# VIKTALEA Frontend

Aplicacion Angular 20 enfocada en la administracion de clientes para el ecosistema Viktalea. Incluye vistas para listar, crear, editar, activar e inactivar clientes, ademas de utilidades para retroalimentacion y confirmaciones.

## Caracteristicas clave
- Listado paginado con filtros por RUC y razon social
- Formularios reactivos con validaciones para altas y ediciones
- Modales de confirmacion para eliminar o reactivar registros
- Sistema de notificaciones tipo toast y componente de carga reutilizable
- Preparada para renderizado del lado del servidor (SSR) con Express

## Stack principal
- Angular 20 con componentes standalone y router moderno
- Tailwind CSS para los estilos utilitarios
- RxJS para el manejo reactivo de flujos de datos
- Express como capa de servidor para SSR

## Requisitos previos
- Node.js 18.19+ o 20.10+
- npm 10+
- (Opcional) Angular CLI 20 para ejecutar comandos 
g

## Instalacion y puesta en marcha
1. Instalar dependencias:
   `bash
   npm install
   `
2. Ajustar el endpoint del backend en src/environments/environment.ts (ApiUrl).
3. Levantar el servidor de desarrollo:
   `bash
   npm start
   `
   El proyecto queda disponible en http://localhost:4200/ con recarga automatica.

### Renderizado del lado del servidor (SSR)
1. Generar el build completo:
   `bash
   npm run build
   `
2. Servir el bundle compilado:
   `bash
   npm run serve:ssr:VIKTALEA_frontend
   `
   El servidor Express atiende las solicitudes en el puerto configurado (valor por defecto 4000).

## Scripts disponibles
- npm start: ejecuta 
- ng serve en modo desarrollo.
- npm run build: compila la aplicacion para produccion.
- npm run watch: genera builds incrementales en modo desarrollo.
- npm test: corre la suite de pruebas unitarias con Karma y Jasmine.
- npm run serve:ssr:VIKTALEA_frontend: levanta el servidor Node para SSR usando el build generado.

## Estructura destacada
- src/app/components/clientes-list/: listado, filtros y paginacion de clientes.
- src/app/components/clientes-form/: formulario reactivo para alta y edicion.
- src/app/core/models/: definicion de interfaces y contratos con el backend.
- src/app/core/services/cliente/: cliente HTTP para las operaciones CRUD.
- src/app/shared/components/: biblioteca reutilizable (loading, modal, toast).
- src/server.ts: punto de entrada del servidor Express para SSR.

## Estilos y UI
- 	ailwind.config.js expone la configuracion de escaneo para clases utilitarias.
- src/custom-theme.scss y src/styles.css centralizan estilos globales.
- Los componentes comparten patrones de diseno responsivo apoyados en Tailwind.

## Pruebas y calidad
- Ejecutar 
pm test para la bateria de pruebas unitarias.
- Se recomienda agregar pruebas al crear nuevos componentes o servicios.
- Mantener el estilo de codigo con Prettier (configuracion en package.json).

## Configuracion adicional
- Personalizar variables de entorno duplicando src/environments/environment.ts segun los despliegues necesarios.
- public/ alberga activos estaticos que se copian tal cual a la carpeta de distribucion.

## Contribucion
1. Crear una rama feature o fix.
2. Implementar los cambios junto con las pruebas relevantes.
3. Ejecutar 
pm run build y 
pm test antes de abrir el pull request.

## Licencia
El proyecto se mantiene de forma privada para el equipo de Viktalea. Consultar al equipo de producto antes de redistribuir.
