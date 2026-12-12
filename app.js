const $ = id => document.getElementById(id), f = (x, p = 2) => x.toLocaleString('en-US', { maximumFractionDigits: p });
const nums = s => s.split(',').map(Number);
function run() {
  const v = +$('cv').value;
  if (v > 0) { const c = concrete(v, nums($('mix').value), +$('df').value, +$('cw').value);
    $('co').innerHTML = `<div class="big">${f(c.bags, 1)} বস্তা সিমেন্ট</div>বালু ${f(c.sandM3)} m³ (${f(c.sandM3 * 35.3147, 1)} ft³) · খোয়া ${f(c.aggregateM3)} m³ (${f(c.aggregateM3 * 35.3147, 1)} ft³) · ড্রাই ভলিউম ${f(c.dryVolume)} m³`; } else $('co').textContent = '';
  const w = +$('wv').value, br = nums($('bl').value);
  if (w > 0 && br.length === 3 && br.every(x => x > 0)) { const b = brickwork(w, br, +$('jt').value, nums($('mr').value), +$('md').value, +$('bw').value);
    $('bo').innerHTML = `<div class="big">${f(b.bricksWithWaste, 0)} টি ইট</div>(অপচয় ছাড়া ${f(b.bricks, 0)}; প্রতি m³-এ ${f(b.bricksPerM3, 0)}) · মর্টার ${f(b.mortarWet)} m³ → সিমেন্ট ${f(b.cementBags, 1)} বস্তা, বালু ${f(b.sandM3)} m³`; } else $('bo').textContent = '';
}
document.querySelectorAll('input,select').forEach(e => e.addEventListener('input', run)); run();
