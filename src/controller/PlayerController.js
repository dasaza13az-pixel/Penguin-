export class PlayerController {
  constructor(world, penguin, eventBus) {
    this.world = world;
    this.penguin = penguin;
    this.eventBus = eventBus;
    this.keys = new Set();
    addEventListener("keydown", event => this.keys.add(event.key.toLowerCase()));
    addEventListener("keyup", event => this.keys.delete(event.key.toLowerCase()));
  }

  update(dt) {
    const direction = { x: 0, z: 0 };
    if (this.keys.has("a") || this.keys.has("arrowleft")) direction.x--;
    if (this.keys.has("d") || this.keys.has("arrowright")) direction.x++;
    if (this.keys.has("w") || this.keys.has("arrowup")) direction.z--;
    if (this.keys.has("s") || this.keys.has("arrowdown")) direction.z++;
    const length = Math.hypot(direction.x, direction.z) || 1;
    direction.x /= length; direction.z /= length;
    this.penguin.move(direction, dt);
    for (const coin of this.world.coins) {
      if (!coin.collected && coin.mesh.position.distanceTo(this.penguin.group.position) < 1.15) {
        coin.collected = true;
        coin.mesh.visible = false;
        this.penguin.coins++;
        this.eventBus.publish("coins:changed", this.penguin.coins);
        this.eventBus.publish("coin:collected", { total: this.penguin.coins });
      }
    }
  }
}
