export class CustomizationController {
  constructor(penguin, view) { this.penguin = penguin; this.view = view; }

  open() {
    this.view.show("Personalización", `<label>Nombre<input id="penguin-name" maxlength="14" value="${this.penguin.name}"></label>
      <label>Color<select id="penguin-color">
      <option value="#315b9a">Azul</option><option value="#7b4ab5">Morado</option>
      <option value="#e36b85">Rosado</option><option value="#239b86">Verde</option>
      </select></label><p>Tu iglú aparece como elemento decorativo en la isla.</p><button id="save-custom">Guardar</button>`);
    this.view.bind("#save-custom", "click", () => {
      this.penguin.name = this.view.inside.querySelector("#penguin-name").value.trim() || "Pingu";
      this.penguin.setColor(this.view.inside.querySelector("#penguin-color").value);
      this.view.msg("Cambios guardados.");
    });
  }
}
