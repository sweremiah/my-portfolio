const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const compiled = ts.transpileModule(fs.readFileSync('lib/countTagQr.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const loaded = { exports: {} };
new Function('exports', 'module', compiled)(loaded.exports, loaded);
const { countTagQr } = loaded.exports;

// Read the symbol as a scanner would: skip function modules, unmask,
// recover the byte stream, and check its Reed-Solomon syndromes.
function readCodewords(matrix) {
  const reserved = (x, y) => x === 6 || y === 6 ||
    (x <= 8 && y <= 8) || (x >= 13 && y <= 8) || (x <= 8 && y >= 13);
  const bits = [];
  let upward = true;
  for (let column = 20; column > 0; column -= 2) {
    if (column === 6) column--;
    for (let row = 0; row < 21; row++) {
      const y = upward ? 20 - row : row;
      for (const x of [column, column - 1]) if (!reserved(x, y)) bits.push(Number(matrix[y][x]) ^ Number((x + y) % 2 === 0));
    }
    upward = !upward;
  }
  assert.equal(bits.length, 208);
  return Array.from({ length: 26 }, (_, i) => bits.slice(i * 8, i * 8 + 8).reduce((value, bit) => value * 2 + bit, 0));
}
function gfMultiply(a, b) {
  let product = 0;
  for (let i = 7; i >= 0; i--) {
    product = (product << 1) ^ ((product & 128) ? 0x11d : 0);
    if ((b >>> i) & 1) product ^= a;
  }
  return product;
}

test('all branch/location combinations encode the exact ID with valid QR parity', () => {
  for (const branch of [1, 2, 3]) for (const location of ['D', 'W', 'F']) for (const sequence of [1, 5, 9999]) {
    const value = `B${branch}-${location}-26-${String(sequence).padStart(4, '0')}`;
    const matrix = countTagQr(value);
    assert.equal(matrix.length, 21);
    assert.ok(matrix.every(row => row.length === 21));
    const bytes = readCodewords(matrix);
    assert.equal(bytes[0] >>> 4, 4); // Byte-mode indicator.
    const length = ((bytes[0] & 15) << 4) | (bytes[1] >>> 4);
    const decoded = Array.from({ length }, (_, i) => String.fromCharCode(((bytes[i + 1] & 15) << 4) | (bytes[i + 2] >>> 4))).join('');
    assert.equal(decoded, value);
    let root = 1;
    for (let power = 0; power < 7; power++) {
      assert.equal(bytes.reduce((syndrome, byte) => gfMultiply(syndrome, root) ^ byte, 0), 0);
      root = gfMultiply(root, 2);
    }
    // First copy of the level-L / mask-0 format information.
    const positions = [...Array.from({ length: 6 }, (_, i) => [8, i]), [8, 7], [8, 8], [7, 8], ...Array.from({ length: 6 }, (_, i) => [5 - i, 8])];
    assert.equal(positions.reduce((value, [x, y], i) => value | (Number(matrix[y][x]) << i), 0), 0x77c4);
  }
});

test('rejects unsupported inputs instead of returning an invalid symbol', () => {
  for (const value of ['', 'x'.repeat(18), 'タグ', '\n']) assert.throws(() => countTagQr(value));
  assert.equal(countTagQr('x'.repeat(17)).length, 21);
});
