import Phaser from "phaser";

class Bonus extends Phaser.GameObjects.Star {
  constructor(
    scene,
    x,
    y,
    points = 5,
    innerRadius = 10,
    outerRadius = 20,
    color = 0xffff00,
  ) {
    super(scene, x, y, points, innerRadius, outerRadius, color);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setCollideWorldBounds(true);
  }
}

export default Bonus;
