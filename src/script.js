import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import gsap from 'gsap'
import * as dat from 'lil-gui'

//Debug
const gui = new dat.GUI()

//Canvas
const canvas = document.querySelector('canvas.webgl')

//Scene
const scene = new THREE.Scene()

//Object
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xee8af0 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

//Parameter
const parameters = {
    color: 0x89CFF0,
    spin: () => {
        gsap.to(mesh.rotation, {
            duration: 1,
            y: mesh.rotation.y + Math.PI * 2
        })
    }
}

//Debug UI Control
gui.add(mesh.position, 'x').min(-3).max(3).step(0.01).name('Position X')
gui.add(mesh.position, 'y').min(-3).max(3).step(0.01).name('Position Y')
gui.add(mesh.position, 'z').min(-3).max(3).step(0.01).name('Position Z')
gui.add(mesh, 'visible').name('Visible')
gui.add(material, 'wireframe').name('wireframe')
gui.addColor(parameters, 'color')
    .name('Color')
    .onChange(() => {
        material.color.set(parameters.color)
    })
gui.add(parameters, 'spin').name('Spin Cube')


//Sizes
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

//Camera
const camera = new THREE.PerspectiveCamera(
    75,
    sizes.width / sizes.height,
    0.1,
    100
)
camera.position.z = 3
scene.add(camera)

//Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

//Rederer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

//Resize
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

//Animate
const tick = () => {
    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()
gsap.to