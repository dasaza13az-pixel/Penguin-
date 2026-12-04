
import { CorrectAnswerReward } from "../model/RewardStrategies.js";

export class MiniGameController {
  constructor(penguin, view, eventBus) {
    this.penguin = penguin;
    this.view = view;
    this.eventBus = eventBus;

    this.rewardStrategies = {
      correct: new CorrectAnswerReward(),
      incorrect: { getReward: () => 0 }
    };
  }

  open() {
    this.view.show("Minijuego", `<p>¿Cuánto es 8 × 4?</p>
      <button data-answer="24">24</button><button data-answer="32">32</button>
      <button data-answer="36">36</button><p id="result"></p>`);

    this.view.inside.querySelectorAll("[data-answer]").forEach(button => {
      button.addEventListener("click", () => this.answer(button.dataset.answer));
    });
  }

  answer(value) {
    const correct = value === "32";
    const reward = this.rewardStrategies[correct ? "correct" : "incorrect"].getReward();

    if (reward) {
      this.penguin.coins += reward;
      this.eventBus.publish("coins:changed", this.penguin.coins);
    }

    this.view.inside.querySelector("#result").textContent = correct
      ? `¡Correcto! Ganaste ${reward} monedas.`
      : "Inténtalo otra vez.";
  }
}
