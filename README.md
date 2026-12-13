# Microservicio de Tareas

Una API sencilla de tareas creada con Node.js y Express. Incluye lo necesario para correrla con Docker y desplegarla en Kubernetes usando Helm y Argo CD.

## Requisitos

- Node.js y npm instalados (para correr en local).
- Docker (opcional, para usar contenedores).

## Correr en local

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Inicia la aplicación:

   ```bash
   npm start
   ```

   La aplicación estará disponible en `http://localhost:3000`.

3. Para correr las pruebas:

   ```bash
   npm test
   ```

## Endpoints

- `GET /`: Mensaje de bienvenida y versión de la aplicación.
- `GET /health`: Revisa el estado del servicio.
- `GET /tasks`: Lista todas las tareas.
- `POST /tasks`: Crea una tarea nueva. Envía un JSON con el campo `title`, por ejemplo:
  ```json
  { "title": "Mi nueva tarea" }
  ```

## Correr con Docker

1. Construye la imagen:

   ```bash
   docker build -t microservicio-tareas .
   ```

2. Corre el contenedor:

   ```bash
   docker run -p 3000:3000 microservicio-tareas
   ```

## Despliegue en Kubernetes

- `helm/microservicio`: Chart de Helm con la configuración del servicio y el despliegue.
- `argocd/application.yaml`: Aplicación de Argo CD para sincronizar el despliegue automáticamente en el namespace `microservicio`.
