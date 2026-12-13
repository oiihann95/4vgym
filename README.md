# 4VGym

Aplicación web para gestionar las actividades y los monitores de un gimnasio. Está desarrollada con Angular y utiliza una API REST local de prueba implementada con Express.

## Entorno de desarrollo

### Requisitos

- Node.js y npm.
- Un navegador.

### Instalación y ejecución

1. Instala las dependencias desde la raíz del proyecto:

   npm install
 

2. Inicia la API mock en una terminal:

   
   node mock-api/server.js
   

   La API queda disponible en `http://localhost:3000`.

3. Inicia Angular en otra terminal:

   ```bash
   ng serve
   ```

   Abre `http://localhost:4200`. La aplicación se recarga automáticamente al modificar el código.

La API de prueba carga los datos de `mock-api/mock-data/`. Los cambios de actividades se guardan en `activities.json`; los datos de monitores se mantienen en memoria y se reinician al volver a iniciar el servidor.


## Estructura de Angular

- `src/app/app.ts`: componente raíz; incluye la cabecera, el pie de página y el punto de salida de las rutas.
- `src/app/app.routes.ts`: rutas de actividades y monitores.
- `src/app/actividades/`: vista de calendario y actividades.
- `src/app/monitores/`: vista, búsqueda y paginación de monitores.
- `src/app/components/`: componentes reutilizables para tarjetas, formularios, calendario, cabecera y pie.
- `src/app/services/`: comunicación HTTP con la API.
- `src/app/models/`: modelos de actividades, tipos de actividad y monitores.
- `mock-api/`: servidor Express, rutas REST y datos de prueba.

## Instrucciones para continuar el desarrollo

### Pendiente: editar actividades

La tarjeta de actividad ya muestra el botón de edición, y `ActivityService` y la API mock disponen de una operación `PUT`. Falta conectar la interfaz:


### Pendiente: editar monitores

La tarjeta de monitor ya muestra el botón de edición, y `MonitorService` y la API mock disponen de una operación `PUT`. Falta conectar la interfaz:


