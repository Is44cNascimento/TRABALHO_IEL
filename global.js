window.AppState = {
  set: function(key, value) {
    localStorage.setItem('app_' + key, JSON.stringify(value));
  },
  get: function(key) {
    const value = localStorage.getItem('app_' + key);
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  },
  clear: function(key) {
    localStorage.removeItem('app_' + key);
  },
  setMany: function(obj) {
    Object.entries(obj).forEach(([k, v]) => this.set(k, v));
  },
  getAll: function(keys) {
    const obj = {};
    keys.forEach(k => obj[k] = this.get(k));
    return obj;
  }
};

// Garante que todos os cartões fiquem brancos ao carregar a página
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.resultado-card[data-tipo]').forEach(function(card) {
    card.classList.remove('ok');
  });
});