// Observer: los controladores publican eventos y los suscriptores reaccionan.
export class EventBus {
  constructor() { this.listeners = new Map(); }

  subscribe(eventName, listener) {
    if (!this.listeners.has(eventName)) this.listeners.set(eventName, new Set());
    this.listeners.get(eventName).add(listener);
    return () => this.listeners.get(eventName)?.delete(listener);
  }

  publish(eventName, payload) {
    this.listeners.get(eventName)?.forEach(listener => listener(payload));
  }
}
