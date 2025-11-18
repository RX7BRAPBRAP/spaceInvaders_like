import Phaser from "phaser";
import Player from "/working/math0097/r301-js-invaders/object/Player.js";

class Play extends Phaser.Scene {
  create() {
    this.player = new Player(this);
    // enregistrement des touches Q et D
    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.Q,
      right: Phaser.Input.Keyboard.KeyCodes.D,
    });
  }
  // maj des deplacements
  update() {
    if (this.keys.left.isDown && this.keys.right.isUp) {
      this.player.moveLeft();
    } else if (this.keys.right.isDown && this.keys.left.isUp) {
      this.player.moveRight();
    }
  }
}
export default Play;
