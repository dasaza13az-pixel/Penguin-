import { PlayerController } from "./PlayerController.js";
import { ChatController } from "./ChatController.js";
import { CustomizationController } from "./CustomizationController.js";
import { ShopController } from "./ShopController.js";
import { MiniGameController } from "./MiniGameController.js";
import { ModerationController } from "./ModerationController.js";
import { WordFilterPolicy } from "../model/WordFilterPolicy.js";

export class GameController {
  constructor(world, penguin, view, eventBus) {
    this.world = world; this.penguin = penguin; this.view = view; this.eventBus = eventBus;
    const policy = new WordFilterPolicy();
    this.playerController = new PlayerController(world, penguin, eventBus);
    this.chatController = new ChatController(penguin, view, policy, eventBus);
    this.customizationController = new CustomizationController(penguin, view);
    this.shopController = new ShopController(penguin, view, eventBus);
    this.miniGameController = new MiniGameController(penguin, view, eventBus);
    this.moderationController = new ModerationController(view, policy);
    this.bindObserver();
    view.setHandlers({
      chat: () => this.chatController.open(),
      custom: () => this.customizationController.open(),
      shop: () => this.shopController.openShop(),
      bag: () => this.shopController.openInventory(),
      game: () => this.miniGameController.open(),
      admin: () => this.moderationController.open()
    });
  }

  // Observer: la vista se suscribe a cambios publicados por el modelo/controladores.
  bindObserver() {
    this.eventBus.subscribe("coins:changed", total => this.view.coins(total));
    this.eventBus.subscribe("coin:collected", () => this.view.msg("¡Moneda +1!"));
  }

  start() {
    const loop = () => {
      const dt = Math.min(this.world.clock.getDelta(), .05);
      this.playerController.update(dt);
      this.world.update(dt);
      requestAnimationFrame(loop);
    };
    loop();
  }
}
