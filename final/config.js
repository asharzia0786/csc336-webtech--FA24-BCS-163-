// Personal numbers derived from Roll No: FA24-BCS-163 (N = 63)
const ROLL_NUMBER = 'FA24-BCS-163';
const N = 63;
const SEED_COUNT = (N % 5) + 8; // P = 11
const MAX_QTY_PER_ITEM = (N % 5) + 3; // Q = 6
const FREE_SHIPPING_THRESHOLD = N * 100; // T = 6300
const SHIPPING_FEE = 200;

module.exports = {
  ROLL_NUMBER,
  N,
  SEED_COUNT,
  MAX_QTY_PER_ITEM,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE
};
