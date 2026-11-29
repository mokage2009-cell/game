import Phaser from "phaser";

import {
  createDefaultMap,
  terrainColors,
  TerrainType,
  GameMap
} from "../data/mapData";

export class MapEditorScene extends Phaser.Scene {
  private mapData!: GameMap;

  private graphics!: Phaser.GameObjects.Graphics;

  private selectedTerrain: TerrainType = "grass";

  private readonly tileSize = 24;

  private readonly offsetX = 50;

  private readonly offsetY = 85;

  constructor() {
    super("MapEditorScene");
  }

  create(): void {
    this.mapData = createDefaultMap();

    this.add.rectangle(
      480,
      270,
      960,
      540,
      0x151d2b
    );

    this.add.text(
      30,
      20,
      "MAP EDITOR",
      {
        fontSize: "28px",
        color: "#ffffff",
        fontStyle: "bold"
      }
    );

    this.add.text(
      30,
      52,
      "地形を選択してマップをクリックしてください",
      {
        fontSize: "14px",
        color: "#bdc9dc"
      }
    );

    this.graphics = this.add.graphics();

    this.drawMap();

    this.createTerrainButton(
      750,
      120,
      "草原",
      "grass"
    );

    this.createTerrainButton(
      750,
      175,
      "水",
      "water"
    );

    this.createTerrainButton(
      750,
      230,
      "砂地",
      "sand"
    );

    this.createTerrainButton(
      750,
      285,
      "石",
      "stone"
    );

    this.createActionButton(
      750,
      370,
      "保存",
      () => this.saveMap()
    );

    this.createActionButton(
      750,
      430,
      "タイトルへ戻る",
      () => this.scene.start("TitleScene")
    );

    this.input.on(
      "pointerdown",
      (pointer: Phaser.Input.Pointer) => {
        const x = Math.floor(
          (pointer.x - this.offsetX) / this.tileSize
        );

        const y = Math.floor(
          (pointer.y - this.offsetY) / this.tileSize
        );

        if (
          x < 0 ||
          y < 0 ||
          x >= this.mapData.width ||
          y >= this.mapData.height
        ) {
          return;
        }

        this.paintTile(x, y);
      }
    );

    this.add.text(
      750,
      490,
      "選択中：草原",
      {
        fontSize: "14px",
        color: "#ffffff"
      }
    ).setName("terrain-label");
  }

  private drawMap(): void {
    this.graphics.clear();

    for (const tile of this.mapData.tiles) {
      this.graphics.fillStyle(
        terrainColors[tile.terrain]
      );

      this.graphics.fillRect(
        this.offsetX + tile.x * this.tileSize,
        this.offsetY + tile.y * this.tileSize,
        this.tileSize - 1,
        this.tileSize - 1
      );
    }
  }

  private paintTile(
    x: number,
    y: number
  ): void {
    const tile = this.mapData.tiles.find(
      item => item.x === x && item.y === y
    );

    if (!tile) {
      return;
    }

    tile.terrain = this.selectedTerrain;

    this.drawMap();
  }

  private createTerrainButton(
    x: number,
    y: number,
    label: string,
    terrain: TerrainType
  ): void {
    const button = this.add.rectangle(
      x,
      y,
      150,
      42,
      terrainColors[terrain]
    );

    button.setInteractive({
      useHandCursor: true
    });

    this.add.text(
      x,
      y,
      label,
      {
        fontSize: "17px",
        color: "#ffffff"
      }
    ).setOrigin(0.5);

    button.on("pointerdown", () => {
      this.selectedTerrain = terrain;

      const labelObject = this.children.getByName(
        "terrain-label"
      ) as Phaser.GameObjects.Text;

      if (labelObject) {
        labelObject.setText(
          `選択中：${label}`
        );
      }
    });
  }

  private createActionButton(
    x: number,
    y: number,
    label: string,
    action: () => void
  ): void {
    const button = this.add.rectangle(
      x,
      y,
      170,
      45,
      0x344968
    );

    button.setInteractive({
      useHandCursor: true
    });

    this.add.text(
      x,
      y,
      label,
      {
        fontSize: "16px",
        color: "#ffffff"
      }
    ).setOrigin(0.5);

    button.on("pointerdown", action);
  }

  private saveMap(): void {
    try {
      localStorage.setItem(
        "fantasy-rpg-map",
        JSON.stringify(this.mapData)
      );

      window.alert("マップを保存しました！");
    } catch {
      window.alert("保存できませんでした。");
    }
  }
}
