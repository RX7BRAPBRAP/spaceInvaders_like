import Phaser from "phaser";
import Enemy from "../object/Enemy.js";

class EnemyGroup extends Phaser.GameObjects.Group {
  constructor(scene, size = 60, radius = 20) {
    super(scene);

    this.scene = scene;
    this.radius = radius;

    this.classType = Enemy;
    this.maxSize = size;

    scene.add.existing(this);
  }

  start() {
    this.scene.time.addEvent({
      delay: 2000,
      callback: () => this.spawnWave(),
      loop: true,
    });
  }

  spawnWave() {
    // eslint-disable-next-line new-cap -- Phaser.Math.Between is a function, not a constructor
    const count = Phaser.Math.Between(2, 6);

    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line new-cap -- Phaser.Math.Between is a function, not a constructor
      const x = Phaser.Math.Between(
        this.radius,
        this.scene.scale.width - this.radius,
      );
      const y = 50;

      const color = new Phaser.Display.Color(
        // eslint-disable-next-line new-cap -- Phaser.Math.Between is a function, not a constructor
        Phaser.Math.Between(0, 255),
        // eslint-disable-next-line new-cap -- Phaser.Math.Between is a function, not a constructor
        Phaser.Math.Between(0, 255),
        // eslint-disable-next-line new-cap -- Phaser.Math.Between is a function, not a constructor
        Phaser.Math.Between(0, 255),
        255,
      );

      const enemy = this.getFirstDead(true, x, y, this.radius, color.color);

      if (enemy) {
        enemy.setActive(true);
        enemy.setVisible(true);
        enemy.setFillStyle(color.color);

        const offset = this.scene.scale.width * 0.1; // 10% de la largeur de la scène
        const left = Math.max(this.radius, x - offset);
        const right = Math.min(
          this.scene.scale.width - this.radius,
          x + offset,
        );

        this.scene.tweens.add({
          targets: enemy,
          x: { from: left, to: right },
          duration: 2000,
          ease: "Quadratic.InOut",
          yoyo: true,
          repeat: -1,
        });
      }
    }

    const enemiesCopy = [...this.getChildren()];

    this.scene.tweens.add({
      targets: enemiesCopy,
      y: `+=${this.radius * 3}`,
      duration: 1000,
      ease: "Quadratic.InOut",
      onComplete: () => {
        enemiesCopy.forEach((enemy) => {
          if (enemy.y > this.scene.scale.height) {
            this.remove(enemy, true, true);
            this.emit("enemy:bottomReached", enemy);
          }
        });
      },
    });
  }
}

export default EnemyGroup;
