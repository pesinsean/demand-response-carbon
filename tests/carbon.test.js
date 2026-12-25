const assert = require('assert'), fs = require('fs'), path = require('path');
const C = require('../carbon.js');
const close = (a, b, t, m) => assert(Math.abs(a - b) <= t, `${m}: ${a} is not within ${t} of ${b}`);
let n = 0; const test = (name, f) => { f(); n++; console.log('ok', name); };

test('carbon.js matches data/regions.csv', () => {
  const rows = fs.readFileSync(path.join(__dirname, '../data/regions.csv'), 'utf8').trim().split('\n').slice(1);
  assert.equal(rows.length, 27); assert.equal(C.REGIONS.length, 27);
  for (const r of C.REGIONS) assert(rows.some(l => l.startsWith(r[0] + ',') && l.includes(',' + r[2].toFixed(1) + ',')), r[0]);
});
test('headline worked out by hand: 30 MWh in the Mid-Atlantic', () => {
  close(C.saved(), 30 / (1 - 0.042) * 1180.5 / 2204.62, 1e-9, 'tons'); close(C.saved(), 16.8, 0.05, 'tons'); close(C.cars(C.saved()), 3.9, 0.05, 'cars');
});
test('capacity value is $122,039 a year and about $7,300 per ton', () => { close(C.capacityValue(), 333.44 * 366, 1e-6, 'value'); close(C.capacityValue() / C.saved(), 7278, 1, 'per ton'); });
test('running all year saves 292 times as much', () => close(C.yearRound('RFCE') / C.saved(), 8760 / 30, 1e-9, 'ratio'));
test('diesel engines give off about 1,717 lb per MWh', () => close(C.DIESEL * C.LB_PER_TON, 1717, 1, 'diesel'));
test('diesel erases the saving at 72% in the Mid-Atlantic, and is dirtier than the grid in 20 of 27 regions', () => {
  close(C.breakEven('RFCE'), 0.718, 0.001, 'share'); close(C.saved({ diesel: C.breakEven('RFCE') }), 0, 1e-9, 'tons at that share');
  assert.equal(C.REGIONS.filter(r => C.breakEven(r[0]) < 1).length, 20);
});
test('energy used later cancels the saving, and diesel on top adds carbon', () => { close(C.saved({ later: 1 }), 0, 1e-12, 'all later'); assert(C.saved({ later: 1, diesel: 0.5 }) < 0); });
test('savings grow in line with megawatts and hours', () => close(C.saved({ mw: 3, hours: 90 }), 9 * C.saved(), 1e-9, 'nine times'));
test("PJM's own 2022 peak-hour rate of 1,041 lb per MWh gives 15 tons, and EPA's rate is 13% higher", () => {
  close(30 / (1 - C.LOSS) * 1041 / C.LB_PER_TON, 14.8, 0.05, 'tons'); close(C.region('RFCE')[2] / 1041, 1.13, 0.005, 'ratio');
});
console.log(n + ' tests passed');
