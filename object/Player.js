import Phaser from "phaser";

class Player extends Phaser.GameObjects.Rectangle {
  constructor(scene, width = 50, height = 20, color = 0xffffff) {
    // fix la position en bas au centre de la scène
    const x = scene.scale.width / 2;
    const y = scene.scale.height - height / 2;
    super(scene, x, y, width, height, color);
    // Ajout comme élément de scène
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setCollideWorldBounds(true); // true if the Body should collide with the world bounds, otherwise false
  }
  moveLeft() {
    this.x -= 10;
  }

  moveRight() {
    this.x += 10;
  }
}
export default Player;
