import Phaser from "phaser";
import Player from "/working/math0097/r301-js-invaders/object/Player.js";

class Play extends Phaser.Scene {
  create() {
    this.player = new Player(this);
  }
}
export default Play;
