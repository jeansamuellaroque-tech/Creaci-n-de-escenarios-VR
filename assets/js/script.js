import * as THREE from 'three';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';


// ESCENA
const scene = new THREE.Scene();

scene.background = new THREE.Color(0x111111);


// CAMARA
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 2, 5);


// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

document.getElementById('container3D')
.appendChild(renderer.domElement);


// CONTROLES
const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;


// LUCES
const ambientLight =
    new THREE.AmbientLight(0xffffff, 5);

scene.add(ambientLight);

const dirLight =
    new THREE.DirectionalLight(0xffffff, 5);

dirLight.position.set(10,10,10);

scene.add(dirLight);


// GRID
const grid =
    new THREE.GridHelper(50,50);

scene.add(grid);


// CARGAR GLB
const loader = new GLTFLoader();

loader.load(

    './assets/models/aulaY8.glb',

    (gltf) => {

        const model = gltf.scene;

        model.scale.set(1,1,1);

        scene.add(model);

        console.log('✅ MODELO CARGADO');

    },

    undefined,

    (error) => {

        console.error(error);

    }

);


// RESPONSIVE
window.addEventListener('resize', () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});


// ANIMACION
function animate(){

    requestAnimationFrame(animate);

    controls.update();

    renderer.render(scene, camera);

}

animate();