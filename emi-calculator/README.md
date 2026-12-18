# Loan EMI Calculator

A small React component that calculates the monthly EMI, total interest and total payment for a loan.

## Features
- Inputs: loan amount, annual interest rate, tenure (years or months)
- Validation on blur: required, numeric, range limits, whole-number tenure
- Results appear only when all inputs are valid
- Indian rupee formatting (en-IN), responsive, light and dark themes, accessible labels and error alerts

## Run it
```bash
npm install
npm run dev     # start the dev server
npm test        # unit tests for the EMI maths and validation
npm run build   # production build
```

## Formula
`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`
where `P` is the principal, `r` is the monthly rate (annual % ÷ 12 ÷ 100) and `n` is the number of months.
A 0% rate is handled as `P / n`. Total interest = `EMI × n − P`.

## Use the component
Copy `src/EmiCalculator.jsx`, `src/emi.js` and `src/styles.css` into your app and render `<EmiCalculator />`.
Change the limits in `LIMITS` inside `src/emi.js`.

## Project structure
- `src/emi.js`: pure calculation and validation logic
- `src/emi.test.js`: tests
- `src/EmiCalculator.jsx`: UI component
