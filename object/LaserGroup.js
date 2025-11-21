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

  fire(x, y) {
    const laser = this.getFirstDead(true);

    // Pour reinitialiser la position du laser disponible qu'on récupère
    if (laser) {
      laser.setPositon(x, y);
      laser.twin.add({
        targets: laser,
        y: 0,
        duration: 1000,
      });
    }
  }
}
export default LaserGroup;
