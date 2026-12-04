import * as THREE from "three";
import { Entity } from "./Entity.js";

export class Penguin extends Entity {
  constructor() {
    super();
    this.group = new THREE.Group();
    this.coins = 0;
    this.inventory = [];
    this.name = "Pingu";
    this.speed = 5;
    this.body = new THREE.Mesh(
      new THREE.SphereGeometry(.62, 24, 18),
      new THREE.MeshStandardMaterial({ color: 0x315b9a })
    );
    this.body.scale.set(.82, 1.15, .72);
    this.body.position.y = .95;
    this.group.add(this.body);
    const belly = new THREE.Mesh(new THREE.SphereGeometry(.48, 24, 18),
      new THREE.MeshStandardMaterial({ color: 0xf6f1e7 }));
    belly.scale.set(.78, 1.05, .25);
    belly.position.set(0, .91, .39);
    this.group.add(belly);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(.14, .32, 4),
      new THREE.MeshStandardMaterial({ color: 0xffa52f }));
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 1.2, .68);
    this.group.add(beak);
    for (const x of [-.19, .19]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(.055, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x111111 }));
      eye.position.set(x, 1.34, .49);
      this.group.add(eye);
    }
  }

  move(direction, dt) {
    this.group.position.x = THREE.MathUtils.clamp(
      this.group.position.x + direction.x * this.speed * dt, -13, 13);
    this.group.position.z = THREE.MathUtils.clamp(
      this.group.position.z + direction.z * this.speed * dt, -13, 13);
    if (direction.x || direction.z) {
      this.group.rotation.y = Math.atan2(direction.x, direction.z);
    }
  }

  setColor(color) { this.body.material.color.set(color); }
  update(_dt) { /* El movimiento se delega al controlador del jugador. */ }
}
