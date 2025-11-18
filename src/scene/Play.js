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
}
export default Play;
