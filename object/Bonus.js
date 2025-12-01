import Phaser from "phaser";

class Bonus extends Phaser.GameObjects.Star {
  constructor(scene, x, y) {
    super(scene, x, y, 5, 10, 20, 0xffff00);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setCollideWorldBounds(true);
  }
}

export default Bonus;
