/* The Grand Theft — spatial partitioning foundation.
 * Keeps broad-phase world queries local instead of scanning every building.
 * This is deliberately renderer/engine agnostic so later streamed world
 * sectors can reuse the same index.
 */
(function (root) {
  'use strict';

  class SpatialIndex {
    constructor(cellSize) {
      this.cellSize = Number.isFinite(cellSize) && cellSize > 0 ? cellSize : 220;
      this.cells = new Map();
      this.membership = new WeakMap();
      this.size = 0;
    }

    _range(minX, minZ, maxX, maxZ) {
      const s = this.cellSize;
      return {
        minX: Math.floor(Math.min(minX, maxX) / s),
        maxX: Math.floor(Math.max(minX, maxX) / s),
        minZ: Math.floor(Math.min(minZ, maxZ) / s),
        maxZ: Math.floor(Math.max(minZ, maxZ) / s)
      };
    }

    _key(x, z) { return x + ':' + z; }

    insert(item, bounds) {
      if (!item || typeof item !== 'object') return false;
      const b = bounds || item;
      if (!b || ![b.minX, b.minZ, b.maxX, b.maxZ].every(Number.isFinite)) return false;
      this.remove(item);
      const range = this._range(b.minX, b.minZ, b.maxX, b.maxZ);
      const keys = [];
      for (let x = range.minX; x <= range.maxX; x++) {
        for (let z = range.minZ; z <= range.maxZ; z++) {
          const key = this._key(x, z);
          let bucket = this.cells.get(key);
          if (!bucket) this.cells.set(key, bucket = new Set());
          bucket.add(item);
          keys.push(key);
        }
      }
      this.membership.set(item, keys);
      this.size++;
      return true;
    }

    remove(item) {
      const keys = item && this.membership.get(item);
      if (!keys) return false;
      for (const key of keys) {
        const bucket = this.cells.get(key);
        if (!bucket) continue;
        bucket.delete(item);
        if (!bucket.size) this.cells.delete(key);
      }
      this.membership.delete(item);
      this.size = Math.max(0, this.size - 1);
      return true;
    }

    queryAABB(minX, minZ, maxX, maxZ) {
      if (![minX, minZ, maxX, maxZ].every(Number.isFinite)) return [];
      const range = this._range(minX, minZ, maxX, maxZ);
      const found = new Set();
      for (let x = range.minX; x <= range.maxX; x++) {
        for (let z = range.minZ; z <= range.maxZ; z++) {
          const bucket = this.cells.get(this._key(x, z));
          if (!bucket) continue;
          for (const item of bucket) {
            if (item.maxX >= minX && item.minX <= maxX &&
                item.maxZ >= minZ && item.minZ <= maxZ) found.add(item);
          }
        }
      }
      return Array.from(found);
    }

    queryPoint(x, z) {
      if (!Number.isFinite(x) || !Number.isFinite(z)) return [];
      return this.queryAABB(x, z, x, z);
    }

    queryRadius(x, z, radius) {
      if (![x, z, radius].every(Number.isFinite) || radius < 0) return [];
      const r2 = radius * radius;
      return this.queryAABB(x - radius, z - radius, x + radius, z + radius)
        .filter(item => {
          const nx = Math.max(item.minX, Math.min(x, item.maxX));
          const nz = Math.max(item.minZ, Math.min(z, item.maxZ));
          const dx = x - nx, dz = z - nz;
          return dx * dx + dz * dz <= r2;
        });
    }

    clear() {
      this.cells.clear();
      this.membership = new WeakMap();
      this.size = 0;
    }
  }

  root.TGTSpatialIndex = SpatialIndex;
})(typeof window !== 'undefined' ? window : globalThis);
