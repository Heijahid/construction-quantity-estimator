const assert = require('assert'); const Q = require('../logic.js');
const near = (a, b, t = 1e-6) => assert.ok(Math.abs(a - b) < t, a + ' vs ' + b);
let c = Q.concrete(1, [1, 2, 4], 1.54);
near(c.dryVolume, 1.54); near(c.cementM3, 1.54 / 7); near(c.bags, 6.34, 0.01); near(c.sandM3, 0.44); near(c.aggregateM3, 0.88);
near(Q.concrete(10, [1, 1.5, 3], 1.54, 5).dryVolume, 10 * 1.54 * 1.05);
const b = Q.brickwork(1, [240, 115, 70], 10);
near(b.bricksPerM3, 1e9 / (250 * 125 * 80), 1e-6);            // 400 bricks per m3 with 10 mm joints
near(b.bricks, 400, 1e-6);
near(b.mortarWet, 1 - 400 * 240 * 115 * 70 / 1e9, 1e-9);
assert.ok(b.mortarWet > 0 && b.mortarWet < 0.4);
// 1:4 mortar: cement is 1/5 of dry volume
const m = b.mortarWet * 1.27; near(b.sandM3, m * 4 / 5, 1e-9); near(b.cementBags, m / 5 / 0.0347, 1e-6);
console.log('quantity tests passed');
