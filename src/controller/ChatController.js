export class ChatController {
  constructor(penguin, view, policy, eventBus) {
    this.penguin = penguin; this.view = view; this.policy = policy;
    this.eventBus = eventBus; this.messages = [];
  }

  open() {
    const rows = this.messages.map(message =>
      `<p><b>${this.escape(message.name)}:</b> ${this.escape(message.text)}</p>`).join("")
      || "<p>Aún no hay mensajes.</p>";
    this.view.show("Chat local", `<div class="chat">${rows}</div>
      <form id="chat-form"><input id="chat-input" maxlength="100" placeholder="Escribe un mensaje" required>
      <button>Enviar</button></form><small>Chat de demostración: no conecta jugadores reales.</small>`);
    this.view.bind("#chat-form", "submit", event => {
      event.preventDefault();
      const input = this.view.inside.querySelector("#chat-input");
      const message = input.value.trim();
      if (!message) return;
      if (!this.policy.isAllowed(message)) { this.view.msg("Mensaje bloqueado."); return; }
      this.messages.push({ name: this.penguin.name, text: message });
      this.eventBus.publish("chat:message-sent", message);
      this.open();
    });
  }

  escape(value) {
    return value.replace(/[&<>"']/g, char => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    })[char]);
  }
}
