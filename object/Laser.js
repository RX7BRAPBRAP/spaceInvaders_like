import Phaser from "phaser";

class Laser extends Phaser.GameObjects.Ellipse {
  constructor(scene, width = 10, height = 20, color = 0xffaa33) {
    const x = scene.scale.width / 2;
    const y = scene.scale.height - height / 2;
    super(scene, x, y, width, height, color);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setCollideWorldBounds(true);
  }
}

export default Laser;
