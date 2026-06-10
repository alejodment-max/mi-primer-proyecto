# Mi primer proyecto web

Este es un sitio web estático creado para aprender HTML, CSS, JavaScript, Git y
GitHub Pages.

## Arquitectura

```text
.
├── assets/
│   ├── css/
│   │   └── styles.css    # Apariencia y diseño adaptable
│   └── js/
│       └── main.js       # Comportamiento de la página
├── .gitignore            # Archivos que Git debe ignorar
├── index.html            # Contenido y estructura principal
└── README.md             # Documentación del proyecto
```

La separación tiene una intención:

- `index.html` contiene el significado y contenido de la página.
- `assets/css/styles.css` contiene únicamente estilos visuales.
- `assets/js/main.js` contiene la interacción.
- `README.md` explica el propósito, uso y publicación del repositorio.

## Ver el proyecto localmente

Puedes abrir `index.html` directamente en el navegador. Para usar un servidor
local, si tienes Python instalado, ejecuta:

```bash
python3 -m http.server 8000
```

Después visita `http://localhost:8000`.

## Flujo básico de Git

```bash
git status
git add .
git commit -m "Describe claramente el cambio"
git push
```

- `git status`: muestra qué cambió.
- `git add .`: prepara los cambios para guardarlos.
- `git commit`: crea un punto en el historial local.
- `git push`: envía tus commits a GitHub.

## Publicar por primera vez en GitHub

1. Crea una cuenta en [GitHub](https://github.com/) si aún no tienes una.
2. Crea un repositorio nuevo, por ejemplo `mi-primer-proyecto`.
3. No añadas README, `.gitignore` ni licencia desde GitHub, porque ya existen
   localmente.
4. Conecta este proyecto, reemplazando `TU-USUARIO`:

```bash
git remote add origin https://github.com/TU-USUARIO/mi-primer-proyecto.git
git push -u origin main
```

## Activar GitHub Pages

En el repositorio de GitHub:

1. Entra a **Settings** y después a **Pages**.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama `main`, la carpeta `/ (root)` y guarda.
4. Espera unos minutos. El sitio quedará en:
   `https://TU-USUARIO.github.io/mi-primer-proyecto/`

## Próximos ejercicios

- Reemplazar el correo de ejemplo.
- Cambiar textos, colores y tipografía.
- Añadir una sección con proyectos reales.
- Crear una rama para cada mejora.
