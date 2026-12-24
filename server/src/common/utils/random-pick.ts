export function getRandomValue() {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] / Math.pow(2, 32);
}

export function randomPickInRange(min: number, max: number) {
  return min + (max - min) * getRandomValue();
}

export function randomIntInRange(min: number, max: number) {
  return Math.floor(min + (max - min + 1) * getRandomValue());
}
