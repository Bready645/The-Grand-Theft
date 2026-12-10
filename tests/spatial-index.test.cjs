'use strict';

const assert = require('node:assert/strict');
require('../src/engine/spatial-index.js');

const SpatialIndex = globalThis.TGTSpatialIndex;
assert.equal(typeof SpatialIndex, 'function', 'spatial index should export a constructor');

const index = new SpatialIndex(100);
const downtown = { minX: -20, minZ: -20, maxX: 20, maxZ: 20, id: 'downtown' };
const airport = { minX: 280, minZ: -20, maxX: 360, maxZ: 40, id: 'airport' };
const industrial = { minX: -260, minZ: 180, maxX: -180, maxZ: 260, id: 'industrial' };

assert.equal(index.insert(downtown), true);
assert.equal(index.insert(airport), true);
assert.equal(index.insert(industrial), true);
assert.equal(index.size, 3);

assert.deepEqual(index.queryPoint(0, 0).map(x => x.id), ['downtown']);
assert.deepEqual(index.queryAABB(-30, -30, 30, 30).map(x => x.id), ['downtown']);
assert.deepEqual(index.queryRadius(0, 0, 25).map(x => x.id), ['downtown']);
assert.deepEqual(index.queryRadius(250, 0, 20), []);
assert.deepEqual(index.queryRadius(300, 0, 20).map(x => x.id), ['airport']);
assert.deepEqual(index.queryAABB(-210, 190, -190, 210).map(x => x.id), ['industrial']);

assert.equal(index.remove(airport), true);
assert.equal(index.remove(airport), false);
assert.deepEqual(index.queryPoint(300, 0), []);
assert.equal(index.size, 2);

const invalid = {};
assert.equal(index.insert(invalid), false);
index.clear();
assert.equal(index.size, 0);
assert.deepEqual(index.queryAABB(-1000, -1000, 1000, 1000), []);

process.stdout.write('SpatialIndex tests passed.\\n');
