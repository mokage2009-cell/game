import Phaser from "phaser";

import { BootScene } from "../scenes/BootScene";
import { TitleScene } from "../scenes/TitleScene";
import { WorldScene } from "../scenes/WorldScene";
import { MapEditorScene } from "../scenes/MapEditorScene";

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,

  parent: "game-container",

  width: 960,
  height: 540,

  backgroundColor: "#101522",

  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },

  physics: {
    default: "arcade",
    arcade: {
      debug: false
    }
  },

  scene: [
    BootScene,
    TitleScene,
    WorldScene,
    MapEditorScene
  ]
};
