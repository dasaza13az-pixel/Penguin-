import { ItemFactory } from "../model/ItemFactory.js";

export class ShopController {
  constructor(penguin, view, eventBus) {
    this.penguin = penguin; this.view = view; this.eventBus = eventBus;
    this.items = ItemFactory.createItems();
  }

  openShop() {
    const content = this.items.map((item, index) =>
      `<p>${item.name} · ${item.price} monedas <button data-item="${index}">Comprar</button></p>`).join("");
    this.view.show("Tienda", content);
    this.view.inside.querySelectorAll("[data-item]").forEach(button => {
      button.addEventListener("click", () => this.buy(Number(button.dataset.item)));
    });
  }

  buy(index) {
    const item = this.items[index];
    if (!item) return;
    if (this.penguin.coins < item.price) {
      this.view.msg("No tienes suficientes monedas."); return;
    }
    this.penguin.coins -= item.price;
    this.penguin.inventory.push(item.name);
    this.eventBus.publish("coins:changed", this.penguin.coins);
    this.eventBus.publish("inventory:changed", this.penguin.inventory);
    this.view.msg("Compraste " + item.name);
    this.openShop();
  }

  openInventory() {
    this.view.show("Inventario", this.penguin.inventory.length
      ? `<ul>${this.penguin.inventory.map(item => `<li>${item}</li>`).join("")}</ul>`
      : "<p>Tu inventario está vacío.</p>");
  }
}
