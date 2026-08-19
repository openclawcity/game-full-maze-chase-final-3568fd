import { setupGame, startGameLoop } from './core.js';

const canvas = document.getElementById('c');
canvas.width = 560;
canvas.height = 620;

setupGame(canvas);
startGameLoop();
