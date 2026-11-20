Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  get() {
    return window.localStorage;
  },
  set(value) {
    window.localStorage = value;
  },
});
