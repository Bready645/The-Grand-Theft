import { Game } from './core/Game.js';
const loading = document.querySelector('#loading-screen');
const status = document.querySelector('#loading-status');
const game = new Game({ onProgress: message => status.textContent = message });
await game.initialize();
loading.classList.add('hidden');
document.querySelector('#start-game').addEventListener('click', async () => {
  document.querySelector('#main-menu').classList.add('hidden');
  document.querySelector('#hud').classList.remove('hidden');
  await game.start();
});
document.querySelector('#resume-game').addEventListener('click', () => game.resume());
document.querySelector('#save-game').addEventListener('click', () => {
  game.save();
  document.querySelector('#save-status').textContent = 'Progress saved on this device.';
});
document.querySelector('#close-map').addEventListener('click', () => game.closeMap());
