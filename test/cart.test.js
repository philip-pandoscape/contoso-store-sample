import test from 'node:test';
import assert from 'node:assert/strict';
import { total, discount } from '../src/cart.js';

test('an empty cart costs nothing', () => assert.equal(total([]), 0));
test('a cart adds up its items', () => assert.equal(total([{ price: 4, count: 2 }, { price: 1.5, count: 2 }]), 11));
test('ten percent off twenty is eighteen', () => assert.equal(discount(20, 10), 18));

import { shipping } from '../src/cart.js';
test('fifty ships free', () => assert.equal(shipping(50), 0));
test('ten pays for shipping', () => assert.equal(shipping(10), 4.95));
