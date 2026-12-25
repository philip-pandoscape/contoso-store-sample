export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.count, 0);
}

export function discount(amount, percent) {
  return Math.round(amount * (100 - percent)) / 100;
}

export const NOTE_LENGTH = 200;
