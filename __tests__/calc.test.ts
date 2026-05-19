import { calculateImu } from '../src/calc/imu';
import { milestoneBuilder } from '../src/calc/milestone';
import { calculatePianoCasa } from '../src/calc/piano-casa';
import { evaluatePermitTree } from '../src/tree/permits';

test('imu prima casa exempt', () => {
  expect(calculateImu({ renditaCatastale: 600, aliquotaPermille: 10.6, primaCasa: true }).annual).toBe(0);
});

test('imu seconda casa formula', () => {
  const r = calculateImu({ renditaCatastale: 600, aliquotaPermille: 10.6, primaCasa: false });
  expect(r.imponibile).toBeCloseTo(600 * 1.05 * 1.6, 2);
  expect(r.annual).toBeCloseTo(r.imponibile * 0.0106, 2);
});

test('milestone splits', () => {
  const r = milestoneBuilder({ purchasePrice: 200000, reservationFee: 5000, preliminarePct: 20 });
  expect(r.steps[1].amount).toBe(40000);
  expect(r.rogito).toBe(155000);
});

test('piano casa lazio bonus', () => {
  const r = calculatePianoCasa({ existingVolume: 100, region: 'Lazio' });
  expect(r.bonusPct).toBe(20);
  expect(r.added).toBe(20);
  expect(r.total).toBe(120);
});

test('permit tree free maintenance', () => {
  expect(evaluatePermitTree([false, false, true]).label).toBe('Edilizia libera');
});
test('permit tree volume change', () => {
  expect(evaluatePermitTree([true, false, false]).label).toBe('Permesso di Costruire');
});
test('permit tree structure', () => {
  expect(evaluatePermitTree([false, true, false]).label).toBe('SCIA');
});
test('permit tree non-structural light reno', () => {
  expect(evaluatePermitTree([false, false, false]).label).toBe('CILA');
});
