# Prueba Técnica – Backend Developer
Este es el backend para la prueba técnica de Backend Developer.

## Prerequisitos

- [Node.js](https://nodejs.org/) (v14 or newer recommended for ES Modules support)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## Instalación
1. Clona el repositorio:
   ```bash
   git clone <repository_url>
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```  

## Ejecución
Para iniciar el servidor, ejecuta:
```bash
npm start
``` 
El servidor estará corriendo en `http://localhost:4000`.

con docker compose:
1. Asegúrate de tener Docker y Docker Compose instalados.
2. En la raíz del proyecto, ejecuta:
    ```bash
    docker compose up --build
    ```
El servidor estará corriendo en `http://localhost:4000`.

## Endpoints Disponibles
- `GET /categories`: Devuelve todas las rutas completas de las categorías.
- `GET /categories/:id`: Devuelve la categoría correspondiente al ID proporcionado.

