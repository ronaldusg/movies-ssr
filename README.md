# Aplicación de Películas (Next.js + TMDB)

## Descripción de la aplicación
Aplicación web desarrollada con Next.js (App Router y SSR) que permite a los usuarios:
- Ver una lista de películas populares.
- Consultar detalles de una película específica.
- Buscar películas por título.
- Navegar de forma fluida entre secciones.

Los datos se obtienen desde la API pública de The Movie Database (TMDB).

---

## Instrucciones para ejecutar el proyecto y las pruebas
### 1. Clonar el repositorio:
        git clone <url-del-repo>
        cd peliculas-app

### 2. Instalar dependencias:
        npm install

### 3. Crear el archivo .env.local en la raíz del proyecto con la clave de TMDB:
        TMDB_API_KEY=tu_api_key_de_tmdb

### 4. Levantar el servidor en modo desarrollo:
        npm run dev

### 5. Abrir en el navegador:
        http://localhost:3000

## Explicación de la estructura del proyecto

movies-ssr/
├── app/
│   ├── layout.js              # Layout principal con navegación
│   ├── page.js                # Página de inicio (películas populares)
│   ├── movie/
│   │   └── [id]/page.js       # Página de detalle de una película
│   └── search/page.js         # Página de búsqueda de películas
├── .env.local                 # Variable de entorno con TMDB_API_KEY
├── package.json               # Dependencias y scripts
├── next.config.js             # Configuración de Next.js
└── README.md                  # Documentación del proyecto

