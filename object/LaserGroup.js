import Phaser from "phaser";
import Laser from "/working/math0097/r301-js-invaders/object/Laser.js";

class LaserGroup extends Phaser.GameObjects.Group {
  constructor(scene, size = 5) {
    const groupConfig = {
      classType: Laser,
      maxSize: size,
      active: false,
      visible: false,
    };

    super(scene, groupConfig);
    scene.add.existing(this);
  }

  fire(x, y) {
    const laser = this.getFirstDead(true);

    // Pour reinitialiser la position du laser disponible qu'on récupère
    if (laser) {
      laser.setActive(true);
      laser.setVisible(true);

      laser.setPosition(x, y);

      laser.scene.tweens.add({
        targets: laser,
        y: 0,
        duration: 1000,
        ease: "Linear",
        onComplete() {
          this.remove(laser, true, true);
          laser.setActive(false);
          laser.setVisible(false);
          this.add(laser);
        },
      });
    }
  }
}
export default LaserGroup;
