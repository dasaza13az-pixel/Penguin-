import { World } from "./model/World.js";
import { Penguin } from "./model/Penguin.js";
import { EventBus } from "./model/EventBus.js";
import { GameController } from "./controller/GameController.js";
import { HUDView } from "./view/HUDView.js";

const world = new World(document.querySelector("#game"));
const penguin = new Penguin();
const view = new HUDView();
const eventBus = new EventBus();

world.addPenguin(penguin);
new GameController(world, penguin, view, eventBus).start();
