// Factory Method: centraliza la creación de objetos disponibles en la tienda.
export class ItemFactory {
  static createItems() {
    return [
      { name: "Gorra de explorador", price: 3 },
      { name: "Bufanda invernal", price: 4 },
      { name: "Patineta", price: 5 }
    ];
  }
}
