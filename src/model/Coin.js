import * as THREE from "three";
import { Entity } from "./Entity.js";

export class Coin extends Entity {
  constructor(position) {
    super();
    this.collected = false;
    this.mesh = new THREE.Mesh(new THREE.TorusGeometry(.3, .085, 10, 24),
      new THREE.MeshStandardMaterial({ color: 0xffd43b, metalness: .6 }));
    this.mesh.position.copy(position);
    this.mesh.position.y = .8;
  }

  update(dt) {
    if (!this.collected) {
      this.mesh.rotation.y += dt * 2;
      this.mesh.position.y = .8 + Math.sin(performance.now() * .002) * .1;
    }
  }
}
