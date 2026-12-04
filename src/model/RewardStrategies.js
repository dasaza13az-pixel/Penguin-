import { IRewardStrategy } from "./Contracts.js";

// Strategy: se puede cambiar la recompensa sin modificar el minijuego.
export class CorrectAnswerReward extends IRewardStrategy {
  getReward() { return 2; }
}
