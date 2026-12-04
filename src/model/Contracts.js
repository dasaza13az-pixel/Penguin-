// JavaScript no tiene interfaces nativas. Estas clases definen contratos explícitos.
// Las implementaciones deben sobrescribir sus métodos.
export class IChatPolicy {
  isAllowed(_message) { throw new Error("Implementa isAllowed(message)"); }
}

export class IRewardStrategy {
  getReward() { throw new Error("Implementa getReward()"); }
}
