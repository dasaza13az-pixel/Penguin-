import { IChatPolicy } from "./Contracts.js";

export class WordFilterPolicy extends IChatPolicy {
  constructor(blockedWords = ["insulto-demo"]) {
    super();
    this.blockedWords = blockedWords;
  }

  isAllowed(message) {
    const normalized = message.toLowerCase();
    return !this.blockedWords.some(word => normalized.includes(word));
  }

  addWord(word) {
    const normalized = word.trim().toLowerCase();
    if (normalized && !this.blockedWords.includes(normalized)) {
      this.blockedWords.push(normalized);
    }
  }
}
