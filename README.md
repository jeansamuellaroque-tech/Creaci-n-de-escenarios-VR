# Proyecto VR con Three.js y SketchUp

Visualizador 3D Web utilizando Three.js, WebXR y modelos exportados desde SketchUp en formato GLB.

---

# Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Three.js
- WebXR
- GLTFLoader

---

# Características

- Visualización 3D en navegador
- Compatibilidad VR
- Modelo GLB
- OrbitControls
- Responsive Design
- Navbar y Footer
- Glassmorphism UI

---

# Estructura del proyecto

ProyectoVR/
│
├── index.html
│
├── README.md
│
└── assets/
    ├── css/
    │   └── style.css
    │
    ├── js/
    │   └── script.js
    │
    ├── models/
    │   └── aulaY8.glb
    │
    └── img/
        └── favicon.png

---

# Cómo ejecutar el proyecto

## IMPORTANTE

No abrir index.html directamente.

Debe ejecutarse con un servidor local.

---

# Visual Studio Code

Instalar:

- VS Code
- Extensión Live Server

---

# Ejecutar

1. Abrir la carpeta del proyecto
2. Click derecho en index.html
3. Open with Live Server

---

# URL local

http://127.0.0.1:5500/

---

# Conversión SketchUp → GLB

Three.js NO soporta archivos .skp directamente.

Debe convertirse a .glb.

---

# Método recomendado

## SketchUp

Archivo → Exportar → Modelo 3D

Formato:

COLLADA (.dae)

---

## Blender

1. File → Import → Collada (.dae)
2. File → Export → glTF 2.0
3. Seleccionar:

Format: GLB Binary (.glb)

---

# Ubicación del modelo

Guardar el modelo aquí:

assets/models/aulaY8.glb

---

# Compatibilidad VR

Compatible con:

- Meta Quest 2
- Meta Quest 3
- Google Cardboard
- Navegadores WebXR

---

# Librerías CDN

Three.js:

https://unpkg.com/three@0.179.1/

Bootstrap:

https://getbootstrap.com/

---

# Autor

Jean Samuel Laroque

Proyecto desarrollado con Three.js + WebXR.