import type Phaser from 'phaser';
import { TILE_SIZE } from '../config/game-config';
import { getSprite, TERRAINS } from '../data';
import { EDGE_LAYERS } from '../data/tile-edges';
import { spritePixels } from '../logic/sprite-outline';
import { cellOverlays, edgeShape, type EdgeOverlay } from '../logic/tile-edges';
import type { WorldGrid } from '../logic/world-grid';

// Maastojen pehmeät rajat kartalla (logic/tile-edges.ts): pohjakerroksen päälle tulee kaksi
// kerrosta rosoisia reunapaloja. Reunapalojen kuva tehdään vain niistä yhdistelmistä, joita
// kartalla on, ja tehdään uudelleen vain, jos kartta muuttuu (esim. rappuset nousevat).

const EDGE_KEY = 'world-edges';
const COLUMNS = 16;
let builtSignature = '';

function overlayKey(overlay: EdgeOverlay): string {
  return `${overlay.terrain}:${overlay.mask}:${overlay.rim ?? ''}`;
}

/** Laskee reunat jokaiselle ruudulle: layers[k][y][x] = yhdistelmän numero tai -1. */
function collectOverlays(grid: WorldGrid): { layers: number[][][]; keys: EdgeOverlay[] } {
  const index = new Map<string, number>();
  const keys: EdgeOverlay[] = [];
  const layers = Array.from({ length: EDGE_LAYERS }, () =>
    grid.cells.map((row) => row.map(() => -1)),
  );
  grid.cells.forEach((row, y) =>
    row.forEach((_, x) => {
      cellOverlays(grid, x, y).forEach((overlay, k) => {
        const key = overlayKey(overlay);
        let tile = index.get(key);
        if (tile === undefined) {
          tile = keys.length;
          index.set(key, tile);
          keys.push(overlay);
        }
        const target = layers[k]?.[y];
        if (target) {
          target[x] = tile;
        }
      });
    }),
  );
  return { layers, keys };
}

function drawOverlay(ctx: CanvasRenderingContext2D, overlay: EdgeOverlay, slot: number): void {
  const terrain = TERRAINS.find((t) => t.id === overlay.terrain);
  if (!terrain) {
    return;
  }
  const pixels = spritePixels(getSprite(terrain.sprite));
  const left = (slot % COLUMNS) * TILE_SIZE;
  const top = Math.floor(slot / COLUMNS) * TILE_SIZE;
  edgeShape(overlay.mask, overlay.rim !== null).forEach((row, y) =>
    row.forEach((cell, x) => {
      const color = cell === 'rim' ? overlay.rim : cell ? pixels[y]?.[x] : null;
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(left + x, top + y, 1, 1);
      }
    }),
  );
}

function buildEdgeTexture(textures: Phaser.Textures.TextureManager, keys: EdgeOverlay[]): void {
  const signature = keys.map(overlayKey).join('|');
  if (signature === builtSignature && textures.exists(EDGE_KEY)) {
    return;
  }
  if (textures.exists(EDGE_KEY)) {
    textures.remove(EDGE_KEY);
  }
  const rows = Math.max(1, Math.ceil(keys.length / COLUMNS));
  const canvas = textures.createCanvas(EDGE_KEY, COLUMNS * TILE_SIZE, rows * TILE_SIZE);
  if (!canvas) {
    throw new Error('Reunapalojen kuvan luonti epäonnistui');
  }
  keys.forEach((overlay, slot) => drawOverlay(canvas.getContext(), overlay, slot));
  canvas.refresh();
  builtSignature = signature;
}

/** Lisää kartalle reunakerrokset pohjakerroksen päälle. */
export function addEdgeLayers(scene: Phaser.Scene, grid: WorldGrid): void {
  const { layers, keys } = collectOverlays(grid);
  if (keys.length === 0) {
    return;
  }
  buildEdgeTexture(scene.textures, keys);
  for (const data of layers) {
    const map = scene.make.tilemap({ data, tileWidth: TILE_SIZE, tileHeight: TILE_SIZE });
    const tileset = map.addTilesetImage(EDGE_KEY, EDGE_KEY, TILE_SIZE, TILE_SIZE, 0, 0);
    if (tileset) {
      map.createLayer(0, tileset, 0, 0);
    }
  }
}
