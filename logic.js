// Rule-of-thumb material quantities. Defaults are common practice values and MUST be checked against local specs.
const BAG_M3 = 0.0347;        // one 50 kg cement bag ~ 0.0347 m3 (1440 kg/m3 bulk density)
function concrete(vol, mix = [1, 2, 4], dryFactor = 1.54, wastePct = 0) {
  const sum = mix[0] + mix[1] + mix[2], dry = vol * dryFactor * (1 + wastePct / 100);
  const cementM3 = dry * mix[0] / sum;
  return { dryVolume: dry, cementM3, bags: cementM3 / BAG_M3, sandM3: dry * mix[1] / sum, aggregateM3: dry * mix[2] / sum };
}
// Brickwork. Brick and joint sizes in mm. wallVol in m3 (deduct openings yourself).
function brickwork(wallVol, brick = [240, 115, 70], joint = 10, mortarRatio = [1, 4], mortarDry = 1.27, wastePct = 5) {
  const [l, w, h] = brick;
  const perM3 = 1e9 / ((l + joint) * (w + joint) * (h + joint));
  const bricks = wallVol * perM3, brickVol = bricks * l * w * h / 1e9;
  const mortarWet = Math.max(wallVol - brickVol, 0), dry = mortarWet * mortarDry, s = mortarRatio[0] + mortarRatio[1];
  return { bricksPerM3: perM3, bricks, bricksWithWaste: bricks * (1 + wastePct / 100), mortarWet, cementBags: dry * mortarRatio[0] / s / BAG_M3, sandM3: dry * mortarRatio[1] / s };
}
if (typeof module !== 'undefined') module.exports = { concrete, brickwork, BAG_M3 };
