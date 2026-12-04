// Clase abstracta: no se puede instanciar directamente.
export class Entity {
  constructor() {
    if (new.target === Entity) {
      throw new Error("Entity es una clase abstracta y no se puede instanciar.");
    }
  }

  update(_dt) {
    throw new Error("El método update(dt) debe implementarse en la subclase.");
  }
}
