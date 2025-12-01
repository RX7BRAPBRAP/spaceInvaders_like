import Phaser from "phaser";
import Player from "../../object/Player.js";
import LaserGroup from "../../object/LaserGroup.js";
import EnemyGroup from "../../object/EnemyGroup.js";
import BonusGroup from "../../object/BonusGroup.js";
class Play extends Phaser.Scene {
  create() {
    this.player = new Player(this);
    this.lasers = new LaserGroup(this);
    this.enemies = new EnemyGroup(this, 10, 20);
    this.enemies.start();

    this.physics.add.overlap(
      this.lasers,
      this.enemies,
      this.handleLaserCollision,
      null,
      this,
    );

    this.score = 0;
    this.lives = 3;
    this.scoreText = this.add.text(10, 10, "Score: 0", {
      fontSize: "20px",
      fill: "#fff",
    });
    this.livesText = this.add.text(10, 40, "Vies: 3", {
      fontSize: "20px",
      fill: "#fff",
    });

    this.bonusGroup = new BonusGroup(this);
    this.bonusGroup.start();

    this.physics.add.overlap(
      this.player,
      this.bonusGroup,
      this.handleBonusCollision,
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
    this.enemies.on("enemy:bottomReached", () => {
      this.decrementLives();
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
  handleLaserCollision(laser, enemy) {
    this.lasers.remove(laser, true, true);
    this.enemies.remove(enemy, true, true);
    this.score += 10;
    this.scoreText.setText(`Score: ${this.score}`);
  }

  handleBonusCollision(player, bonus) {
    this.bonusGroup.remove(bonus, true, true);

    this.score += 50;
    this.scoreText.setText(`Score: ${this.score}`);
  }

  decrementLives() {
    this.lives -= 1;
    if (this.lives < 0) this.lives = 0;
    this.livesText.setText(`Vies: ${this.lives}`);

    if (this.lives === 0) {
      this.gameOver();
    }
  }

  gameOver() {
    this.enemies.clear(true, true);
    this.player.setActive(false);
    this.player.setVisible(false);

    this.add.text(this.scale.width / 3, this.scale.height / 2, "GAME OVER", {
      fontSize: "40px",
      fill: "#ff0000",
    });

    this.scene.pause();
  }
}
export default Play;
