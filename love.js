const ctx = document.getElementById('canvas').getContext('2d');
ctx.font = '20px Arial';
const strip$ = document.getElementById('strip');
let ship;
let isEvenAlien = false;
// class Beam
// class Bomb
// class Alien

class Alien {
  constructor(x, y, point, offset) {
    this.x = x;
    this.y = y;
    this.point = point;
    this.offset = offset;
  }
  draw(ctx) {
    ctx.drawImage(strip$, this.offset + (isEvenAlien ? 0 : 24), 0, 24, 24, this.x, this.y, 24, 24);
  }
}

// class Ship
class Ship {
  constructor() {
    this.x = 0;
    this.y = 550;
    this.offset = 192;
    this.moveL = false;
    this.moveR = false;
  }
  draw(ctx) {
    ctx.drawImage(strip$, this.offset, 0, 24, 24, this.x, this.y, 24, 24);
  }
}
// bitmap
// init()
function init() {
  start();
}
// start()
function start() {
  ship = new Ship();
  ship.draw(ctx);
}
// keyDown()
// keyUp()
// alienLoop()
// gameOver()
// mainLoop()
// draw()
