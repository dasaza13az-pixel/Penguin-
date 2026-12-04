export class ModerationController {
  constructor(view, policy) { this.view = view; this.policy = policy; }

  open() {
    this.view.show("Moderación de chat", `<label>Palabra para bloquear<input id="blocked-word" placeholder="Palabra"></label>
      <button id="add-word">Añadir filtro</button>
      <p>Filtros: ${this.policy.blockedWords.join(", ")}</p>
      <small>Moderación local de esta sesión; no existe servidor multiusuario.</small>`);
    this.view.bind("#add-word", "click", () => {
      const word = this.view.inside.querySelector("#blocked-word").value;
      this.policy.addWord(word);
      this.open();
      this.view.msg("Filtro actualizado.");
    });
  }
}
