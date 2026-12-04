import * as THREE from "three";
import { Coin } from "./Coin.js";

export class World {
  constructor(container) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x9bdcf5);
    this.camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, .1, 100);
    this.camera.position.set(0, 11, 17);
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    container.appendChild(this.renderer.domElement);
    this.clock = new THREE.Clock();
    this.coins = [];
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x668b75, 2));
    const sun = new THREE.DirectionalLight(0xffffff, 2);
    sun.position.set(-7, 14, 8);
    this.scene.add(sun);
    const island = new THREE.Mesh(new THREE.CylinderGeometry(17, 17, .8, 64),
      new THREE.MeshStandardMaterial({ color: 0x79c985 }));
    island.position.y = -.42;
    this.scene.add(island);
    const sea = new THREE.Mesh(new THREE.CircleGeometry(32, 64),
      new THREE.MeshStandardMaterial({ color: 0x45b9df }));
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -.9;
    this.scene.add(sea);
    for (const [x, z] of [[-8,-5],[8,-6],[-9,7],[9,6],[0,-11]]) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,1.2,8),
        new THREE.MeshStandardMaterial({ color: 0x87552e }));
      trunk.position.set(x,.25,z); this.scene.add(trunk);
      const top = new THREE.Mesh(new THREE.ConeGeometry(1,2.2,8),
        new THREE.MeshStandardMaterial({ color: 0x258b61 }));
      top.position.set(x,1.8,z); this.scene.add(top);
    }
    const igloo = new THREE.Mesh(new THREE.SphereGeometry(2,24,16,0,Math.PI*2,0,Math.PI/2),
      new THREE.MeshStandardMaterial({ color: 0xf4fbff }));
    igloo.position.set(-7,0,3); this.scene.add(igloo);
    for (const [x,z] of [[-6,-2],[4,-4],[7,3],[-4,6],[1,9],[10,0],[0,-8],[-11,0]]) {
      const coin = new Coin(new THREE.Vector3(x,.8,z));
      this.coins.push(coin); this.scene.add(coin.mesh);
    }
    addEventListener("resize", () => {
      this.camera.aspect = innerWidth / innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(innerWidth, innerHeight);
    });
  }

  addPenguin(penguin) { this.penguin = penguin; this.scene.add(penguin.group); }

  update(dt) {
    this.coins.forEach(coin => coin.update(dt));
    if (this.penguin) {
      const target = this.penguin.group.position.clone().add(new THREE.Vector3(0,10,15));
      this.camera.position.lerp(target, 1 - Math.exp(-dt * 3));
      this.camera.lookAt(this.penguin.group.position);
    }
    this.renderer.render(this.scene, this.camera);
  }
}
