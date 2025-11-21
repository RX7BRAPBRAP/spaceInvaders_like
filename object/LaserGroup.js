import Phaser from "phaser";
import Laser from "/working/math0097/r301-js-invaders/object/Laser.js";

class LaserGroup extends Phaser.GameObjects.Group {
  constructor(scene, size = 5) {
    const groupConfig = {
      classType: Laser,
      maxSize: size,
      runChildUpdate: false,
    };

    super(scene, groupConfig);
    scene.add.existing(this);
  }
}
export default LaserGroup;
