/** Version 1-L QR encoder for short ASCII count-tag IDs (up to 17 bytes).
 * Uses byte mode, seven Reed-Solomon parity bytes, and mask pattern 0.
 */
export function countTagQr(value: string): boolean[][] {
  if (!/^[\x20-\x7e]{1,17}$/.test(value)) throw new Error("Count-tag QR values must contain 1-17 ASCII characters.");
  const bits: number[] = [];
  const append = (value: number, length: number) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);
  };
  append(4, 4); // Byte mode.
  append(value.length, 8);
  for (const character of value) append(character.charCodeAt(0), 8);
  append(0, Math.min(4, 152 - bits.length));
  while (bits.length % 8) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((byte, bit) => byte * 2 + bit, 0));
  for (let pad = 0; data.length < 19; pad++) data.push(pad % 2 ? 0x11 : 0xec);

  function multiply(a: number, b: number) {
    let result = 0;
    for (; b; b >>>= 1) {
      if (b & 1) result ^= a;
      a <<= 1;
      if (a & 0x100) a ^= 0x11d;
    }
    return result;
  }
  let generator = [1];
  let root = 1;
  for (let i = 0; i < 7; i++) {
    const next = Array(generator.length + 1).fill(0) as number[];
    generator.forEach((coefficient, j) => { next[j] ^= coefficient; next[j + 1] ^= multiply(coefficient, root); });
    generator = next;
    root = multiply(root, 2);
  }
  const parity = Array(7).fill(0) as number[];
  for (const byte of data) {
    const factor = byte ^ parity.shift()!;
    parity.push(0);
    for (let i = 0; i < 7; i++) parity[i] ^= multiply(generator[i + 1], factor);
  }
  const codewords = [...data, ...parity];
  const size = 21;
  const modules = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  const reserved = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  function mark(x: number, y: number, dark: boolean) {
    if (x >= 0 && x < size && y >= 0 && y < size) { modules[y][x] = dark; reserved[y][x] = true; }
  }
  for (let i = 0; i < size; i++) { mark(6, i, i % 2 === 0); mark(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [17, 3], [3, 17]]) {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const distance = Math.max(Math.abs(dx), Math.abs(dy));
      mark(cx + dx, cy + dy, distance !== 2 && distance !== 4);
    }
  }
  // Error correction level L, mask 0, BCH-encoded and XOR-masked.
  const format = 0x77c4;
  const bit = (i: number) => Boolean((format >>> i) & 1);
  for (let i = 0; i <= 5; i++) mark(8, i, bit(i));
  mark(8, 7, bit(6)); mark(8, 8, bit(7)); mark(7, 8, bit(8));
  for (let i = 9; i < 15; i++) mark(14 - i, 8, bit(i));
  for (let i = 0; i < 8; i++) mark(size - 1 - i, 8, bit(i));
  for (let i = 8; i < 15; i++) mark(8, size - 15 + i, bit(i));
  mark(8, size - 8, true);

  let cursor = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vertical = 0; vertical < size; vertical++) {
      const y = ((right + 1) & 2) === 0 ? size - 1 - vertical : vertical;
      for (let offset = 0; offset < 2; offset++) {
        const x = right - offset;
        if (reserved[y][x]) continue;
        const dataBit = Boolean((codewords[cursor >>> 3] >>> (7 - (cursor & 7))) & 1);
        modules[y][x] = dataBit !== ((x + y) % 2 === 0);
        cursor++;
      }
    }
  }
  return modules;
}
