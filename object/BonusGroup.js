import Phaser from "phaser";
import Bonus from "../object/Bonus.js";

class BonusGroup extends Phaser.GameObjects.Group {
  constructor(scene) {
    super(scene, {
      classType: Bonus,
    });
    this.scene = scene;
    scene.add.existing(this);
  }

  start() {
    this.#setTimeout();
  }

  #setTimeout() {
    // eslint-disable-next-line new-cap -- Phaser.Math.Between is a function, not a constructor
    const delay = Phaser.Math.Between(2000, 4000);

    this.scene.time.addEvent({
      delay,
      callback: () => {
        this.spawnBonus();
      },
    });
  }

  spawnBonus() {
    // eslint-disable-next-line new-cap -- Phaser.Math.Between is a function, not a constructor
    const x = Phaser.Math.Between(20, this.scene.scale.width - 20);
    const y = -20;

    const bonus = this.getFirstDead(true, x, y);

    if (bonus) {
      bonus.setActive(true);
      bonus.setVisible(true);

      this.scene.tweens.add({
        targets: bonus,
        y: this.scene.scale.height + 20,
        duration: 4000,
        ease: "Linear",
        onComplete: () => {
          this.remove(bonus, true, true);
          this.#setTimeout();
        },
      });
    }
  }
}

export default BonusGroup;
