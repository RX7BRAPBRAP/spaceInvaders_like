import Phaser from "phaser";
import Player from "/working/math0097/r301-js-invaders/object/Player.js";
import LaserGroup from "/working/math0097/r301-js-invaders/object/LaserGroup.js";
import EnemyGroup from "/working/math0097/r301-js-invaders/object/EnemyGroup.js";
class Play extends Phaser.Scene {
  create() {
    this.player = new Player(this);
    this.lasers = new LaserGroup(this);
    this.enemies = new EnemyGroup(this, 10, 20);
    this.enemies.start();

    this.physics.add.overlap(
      this.lasers,
      this.enemies,
      this.handleCollision,
      null,
      this,
    );

    // enregistrement des touches Q et D
    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.Q,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      fire: Phaser.Input.Keyboard.KeyCodes.SPACE,
    });

    this.input.keyboard.on("keydown-SPACE", () => {
      this.handleFire();
    });
  }
  // maj des deplacements
  update() {
    if (this.keys.left.isDown && this.keys.right.isUp) {
      this.player.moveLeft();
    }
    if (this.keys.right.isDown && this.keys.left.isUp) {
      this.player.moveRight();
    }
  }
  handleFire() {
    this.cameras.main.flash(200, 255, 255, 255);
    this.lasers.fire(this.player.x, this.player.y);
  }
  handleCollision(laser, enemy) {
    this.lasers.remove(laser, true, true);
    this.enemies.remove(enemy, true, true);
  }
}
export default Play;
