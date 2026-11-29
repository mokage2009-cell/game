import Phaser from "phaser";

export class TitleScene extends Phaser.Scene {
  constructor() {
    super("TitleScene");
  }

  create(): void {
    const centerX = 480;

    this.add.rectangle(
      centerX,
      270,
      960,
      540,
      0x101522
    );

    this.add.text(
      centerX,
      125,
      "FANTASY RPG",
      {
        fontSize: "48px",
        color: "#ffffff",
        fontStyle: "bold"
      }
    ).setOrigin(0.5);

    this.add.text(
      centerX,
      185,
      "オリジナルファンタジーRPG",
      {
        fontSize: "18px",
        color: "#b8c3d8"
      }
    ).setOrigin(0.5);

    this.createButton(
      centerX,
      290,
      "ゲームを始める",
      () => this.scene.start("WorldScene")
    );

    this.createButton(
      centerX,
      365,
      "マップ編集",
      () => this.scene.start("MapEditorScene")
    );

    this.add.text(
      centerX,
      475,
      "DEVELOPMENT VERSION",
      {
        fontSize: "13px",
        color: "#718096"
      }
    ).setOrigin(0.5);
  }

  private createButton(
    x: number,
    y: number,
    label: string,
    action: () => void
  ): void {
    const button = this.add.rectangle(
      x,
      y,
      260,
      54,
      0x263750
    );

    button.setInteractive({ useHandCursor: true });

    const text = this.add.text(
      x,
      y,
      label,
      {
        fontSize: "20px",
        color: "#ffffff"
      }
    ).setOrigin(0.5);

    button.on("pointerover", () => {
      button.setFillStyle(0x3b587c);
    });

    button.on("pointerout", () => {
      button.setFillStyle(0x263750);
    });

    button.on("pointerdown", action);

    text.setInteractive();
    text.on("pointerdown", action);
  }
}
