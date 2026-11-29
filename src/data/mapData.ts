export type TerrainType =
  | "grass"
  | "water"
  | "sand"
  | "stone";

export interface MapTile {
  x: number;
  y: number;
  terrain: TerrainType;
}

export interface GameMap {
  id: string;
  name: string;

  width: number;
  height: number;

  mode: "grid" | "free";

  tiles: MapTile[];
}

export const defaultMap: GameMap = {
  id: "starting_field",

  name: "始まりの草原",

  width: 30,
  height: 18,

  mode: "grid",

  tiles: []
};

export const terrainColors: Record<TerrainType, number> = {
  grass: 0x548b45,
  water: 0x347fc1,
  sand: 0xc7a75b,
  stone: 0x777777
};

export function createDefaultMap(): GameMap {
  const map: GameMap = {
    ...defaultMap,
    tiles: []
  };

  for (let y = 0; y < map.height; y++) {
    for (let x = 0; x < map.width; x++) {
      map.tiles.push({
        x,
        y,
        terrain: "grass"
      });
    }
  }

  return map;
}
