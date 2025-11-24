# Página Navideña SENA - Flask

## Instalación y Ejecución

### 1. Instalar Python y Flask
```bash
pip install flask
```

### 2. Ejecutar la aplicación
```bash
python app.py
```

### 3. Abrir en el navegador
```
http://127.0.0.1:5000
```

## Estructura del Proyecto
```
plantilladaniel/
├── app.py                 # Aplicación Flask principal
├── requirements.txt       # Dependencias
├── templates/
│   └── index.html        # Template HTML
├── static/
│   ├── css/
│   │   └── styles.css    # Estilos CSS
│   ├── js/
│   │   └── script.js     # JavaScript
│   └── imagen/           # Imágenes y GIFs
└── README_FLASK.md       # Este archivo
```

## Comandos útiles
- `python app.py` - Ejecutar en modo desarrollo
- `Ctrl+C` - Detener el servidor
- Cambios en templates se ven automáticamente (debug=True)