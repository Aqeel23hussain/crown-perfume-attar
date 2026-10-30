import test from 'node:test';
import assert from 'node:assert/strict';
import { colors } from '../packages/design-system/src/tokens/colors.ts';
import { typography } from '../packages/design-system/src/tokens/typography.ts';
import { geometry } from '../packages/design-system/src/tokens/geometry.ts';
import { springs } from '../packages/motion-system/src/presets/springs.ts';

test('Design Tokens: Sacred Arabian Palette contains required canonical colors', () => {
  // Midnight Emerald verification
  assert.equal(colors.emerald[950], '#06231A', 'Primary brand core must be #06231A');
  assert.equal(colors.emerald[900], '#0B3026');

  // Antique Gold verification
  assert.equal(colors.gold[500], '#C5A059', 'Signature antique gold must be #C5A059');
  assert.equal(colors.gold[400], '#D4AF37', 'Royal gold highlight must be #D4AF37');

  // Warm Ivory verification
  assert.equal(colors.ivory[100], '#FBF9F4', 'Signature warm ivory canvas must be #FBF9F4');
  assert.equal(colors.ivory[50], '#FDFBF7');

  // Dark Walnut verification
  assert.equal(colors.walnut[950], '#1A120B', 'Signature aged walnut must be #1A120B');
});

test('Typography Tokens: Fonts pairing matches luxury specifications', () => {
  assert.ok(typography.fonts.serif.includes('Cormorant Garamond'), 'Must use Cormorant Garamond serif');
  assert.ok(typography.fonts.sans.includes('Montserrat'), 'Must use Montserrat sans');
  assert.ok(typography.scale.display.fontFamily.includes('Cormorant Garamond'));
});

test('Geometry Tokens: Arabian architectural curves and shadow glows defined', () => {
  assert.equal(geometry.radii.archTop, '32px 32px 4px 4px');
  assert.ok(geometry.shadows.goldGlow.includes('rgba(197, 160, 89'));
});

test('Motion Physics: Springs are calibrated for luxury elegance and reduced-motion instant snap', () => {
  assert.equal(springs.luxuryGentle.type, 'spring');
  assert.ok(springs.luxuryGentle.damping >= 20, 'Luxury gentle motion must not oscillate frenetically');
  assert.equal(springs.reducedMotionInstant.duration, 0, 'Reduced motion must be instantaneous 0ms duration');
});
