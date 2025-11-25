import Phaser from "phaser";

class Laser extends Phaser.GameObjects.Ellipse {
  constructor(scene, width = 10, height = 20, _color = 0xffaa33) {
    const x = scene.scale.width / 2;
    const y = scene.scale.height - height / 2;
    super(scene, x, y, 10, 20, 0xffaa33);
    scene.add.existing(this);
    scene.physics.add.existing(this);
  }
}

export default Laser;
