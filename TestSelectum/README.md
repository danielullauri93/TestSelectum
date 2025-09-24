# Mini API REST de Gestión de Etapas de Proceso

Este proyecto implementa una mini API REST para gestionar un catálogo de etapas de procesos de negocio, incluyendo un historial de cambios con simulación de trazabilidad tipo blockchain. Cuenta con un backend en Node.js (Express) y un frontend sencillo en AngularJS.

## Características

-   **Gestión de Etapas:** Permite registrar nuevas etapas de procesos de negocio (ej. "Solicitud de Cotización", "Orden de Compra").
-   **Historial de Cambios:** Cada registro o actualización de una etapa genera un evento en un historial.
-   **Trazabilidad (Simulación Blockchain):** Cada registro en el historial incluye un hash encadenado, proporcionando una simulación de trazabilidad inmutable.
-   **API REST:** Backend robusto para interactuar con los datos.
-   **Interfaz de Usuario:** Frontend en AngularJS para registrar etapas y visualizar el catálogo y su historial.
-   **Modularidad:** Backend estructurado en módulos (rutas, controladores, modelos, configuración).

## Tecnologías Utilizadas

### Backend
-   **Node.js:** Entorno de ejecución.
-   **Express.js:** Framework web para la API REST.
-   **`pg`:** Cliente para PostgreSQL.
-   **`crypto`:** Módulo nativo de Node.js para hashing.
-   **`cors`:** Middleware para habilitar Cross-Origin Resource Sharing.
-   **`body-parser`:** Middleware para parsear cuerpos de solicitud JSON.

### Base de Datos
-   **PostgreSQL:** Base de datos relacional para persistencia de datos y historial.

### Frontend
-   **AngularJS (v1.8.2):** Framework JavaScript para la interfaz de usuario.
-   **Bootstrap (v4.5.2):** Framework CSS para un diseño responsivo y estilizado.

## Prerrequisitos

Antes de empezar, asegúrate de tener instalado lo siguiente:

-   [**Node.js**](https://nodejs.org/): Versión 14 o superior.
-   [**npm**](https://www.npmjs.com/): Gestor de paquetes de Node.js (viene con Node.js).
-   [**PostgreSQL**](https://www.postgresql.org/download/): Servidor de base de datos.

## Configuración del Proyecto

1.  **Clonar el repositorio (si aplica) o descargar los archivos.**

2.  **Configuración del Backend:**
    a.  Navega al directorio `backend`:
        ```bash
        cd backend
        ```
    b.  Instala las dependencias de Node.js:
        ```bash
        npm install
        ```

3.  **Configuración de la Base de Datos (PostgreSQL):**
    a.  **Crear la Base de Datos:**
        Abre tu cliente de PostgreSQL (ej. `psql`) y crea una nueva base de datos. El nombre por defecto usado en el proyecto es `proceso_negocio_db`.
        ```sql
        CREATE DATABASE proceso_negocio_db;
        ```
    b.  **Crear las Tablas:**
        Desde la raíz del proyecto, ejecuta el script SQL para crear las tablas necesarias. Asegúrate de reemplazar `tu_usuario_postgres` con tu usuario de PostgreSQL.
        ```bash
        psql -U tu_usuario_postgres -d proceso_negocio_db -f backend/db_setup.sql
        ```
    c.  **Actualizar Credenciales:**
        Edita el archivo `backend/config/db.js` y actualiza las credenciales de conexión a tu base de datos PostgreSQL (usuario, contraseña, host, puerto, nombre de la base de datos).

4.  **Configuración del Frontend:**
    No se requiere instalación de dependencias para el frontend, ya que AngularJS y Bootstrap se cargan desde CDN.

## Cómo Ejecutar la Aplicación

1.  **Iniciar el Servidor Backend:**
    Abre una terminal en la raíz del proyecto y ejecuta:
    ```bash
    node backend/server.js
    ```
    El servidor se iniciará en `http://localhost:3000`. Mantén esta terminal abierta.

2.  **Abrir el Frontend:**
    Navega al directorio `frontend` y abre el archivo `index.html` directamente en tu navegador web preferido.

## Endpoints de la API

El backend expone los siguientes endpoints bajo la ruta `/api`:

-   `GET /api/etapas`: Obtiene todas las etapas de proceso actuales.
-   `GET /api/historial`: Obtiene el historial completo de cambios de las etapas.
-   `POST /api/etapas`: Crea una nueva etapa de proceso. Requiere un cuerpo JSON con `nombre` y `descripcion`.

## Uso del Frontend

La interfaz de usuario permite:

-   **Registrar Nuevas Etapas:** Utiliza el formulario en la parte superior para añadir el nombre y la descripción de una nueva etapa.
-   **Ver Etapas Actuales:** La sección "Etapas del Proceso Actuales" muestra un listado de todas las etapas registradas.
-   **Ver Historial de Cambios:** La sección "Historial de Cambios (Trazabilidad Blockchain)" muestra un registro cronológico de todas las creaciones de etapas, incluyendo los hashes encadenados.

## Consideraciones Adicionales

Durante el desarrollo, se utilizó una versión del backend con **almacenamiento en memoria** para facilitar la iteración sin necesidad de una base de datos. La versión actual está configurada para **PostgreSQL**. Si en algún momento necesitas volver a la versión en memoria para pruebas rápidas, puedes solicitarla.
