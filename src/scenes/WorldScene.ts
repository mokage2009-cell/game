import Phaser from "phaser";

import {
  createDefaultMap,
  terrainColors
} from "../data/mapData";

export class WorldScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  private wasd!: Record<string, Phaser.Input.Keyboard.Key>;

  private mapGraphics!: Phaser.GameObjects.Graphics;

  private readonly tileSize = 32;

  constructor() {
    super("WorldScene");
  }

  create(): void {
    const map = createDefaultMap();

    this.mapGraphics = this.add.graphics();

    map.tiles.forEach(tile => {
      this.mapGraphics.fillStyle(
        terrainColors[tile.terrain]
      );

      this.mapGraphics.fillRect(
        tile.x * this.tileSize,
        tile.y * this.tileSize,
        this.tileSize,
        this.tileSize
      );
    });

    this.player = this.add.rectangle(
      480,
      270,
      22,
      22,
      0xf4d35e
    );

    this.cursors = this.input.keyboard!.createCursorKeys();

    this.wasd = this.input.keyboard!.addKeys(
      "W,A,S,D"
    ) as Record<string, Phaser.Input.Keyboard.Key>;

    this.add.text(
      15,
      15,
      "移動：WASD / 矢印キー",
      {
        fontSize: "15px",
        color: "#ffffff",
        backgroundColor: "#000000"
      }
    ).setScrollFactor(0);

    this.add.text(
      15,
      45,
      "ESC：タイトルへ戻る",
      {
        fontSize: "15px",
        color: "#ffffff",
        backgroundColor: "#000000"
      }
    ).setScrollFactor(0);

    this.cameras.main.startFollow(this.player);

    this.cameras.main.setBounds(
      0,
      0,
      map.width * this.tileSize,
      map.height * this.tileSize
    );

    this.input.keyboard!.on("keydown-ESC", () => {
      this.scene.start("TitleScene");
    });
  }

  update(): void {
    const speed = 180;

    let dx = 0;
    let dy = 0;

    if (
      this.cursors.left.isDown ||
      this.wasd.A.isDown
    ) {
      dx = -1;
    }

    if (
      this.cursors.right.isDown ||
      this.wasd.D.isDown
    ) {
      dx = 1;
    }

    if (
      this.cursors.up.isDown ||
      this.wasd.W.isDown
    ) {
      dy = -1;
    }

    if (
      this.cursors.down.isDown ||
      this.wasd.S.isDown
    ) {
      dy = 1;
    }

    if (dx !== 0 && dy !== 0) {
      dx *= Math.SQRT1_2;
      dy *= Math.SQRT1_2;
    }

    this.player.x += dx * speed * (1 / 60);
    this.player.y += dy * speed * (1 / 60);

    this.player.x = Phaser.Math.Clamp(
      this.player.x,
      12,
      948
    );

    this.player.y = Phaser.Math.Clamp(
      this.player.y,
      12,
      564
    );
  }
}
