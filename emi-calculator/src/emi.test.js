import test from "node:test";
import assert from "node:assert/strict";
import { calculateEmi, validateField } from "./emi.js";

test("standard loan: 10,00,000 at 9% for 20 years", () => {
  const { emi, totalInterest } = calculateEmi(1000000, 9, 240);
  assert.equal(Math.round(emi), 8997);
  assert.equal(Math.round(totalInterest), Math.round(emi * 240 - 1000000));
});

test("zero interest splits principal evenly", () => {
  const { emi, totalInterest } = calculateEmi(120000, 0, 12);
  assert.equal(emi, 10000);
  assert.equal(totalInterest, 0);
});

test("validation", () => {
  assert.equal(validateField("amount", ""), "Enter a value.");
  assert.notEqual(validateField("amount", "abc"), "");
  assert.notEqual(validateField("rate", "-1"), "");
  assert.notEqual(validateField("tenureMonths", "12.5"), "");
  assert.equal(validateField("rate", "8.5"), "");
});
