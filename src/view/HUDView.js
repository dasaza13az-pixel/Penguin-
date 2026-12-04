export class HUDView {
  constructor() {
    this.panel = document.querySelector("#panel");
    this.inside = document.querySelector("#inside");
    this.toast = document.querySelector("#toast");
    this.handlers = {};
    document.querySelectorAll("[data-p]").forEach(button => {
      button.addEventListener("click", () => this.handlers[button.dataset.p]?.());
    });
    document.querySelector("#close").addEventListener("click", () => this.panel.classList.add("hide"));
  }

  setHandlers(handlers) { this.handlers = handlers; }
  coins(total) { document.querySelector("#coins").textContent = total; }
  show(title, html) {
    this.inside.innerHTML = `<h2>${title}</h2>${html}`;
    this.panel.classList.remove("hide");
  }
  msg(message) {
    this.toast.textContent = message;
    this.toast.classList.add("show");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.classList.remove("show"), 1800);
  }
  bind(selector, eventName, callback) {
    this.inside.querySelector(selector)?.addEventListener(eventName, callback);
  }
}
