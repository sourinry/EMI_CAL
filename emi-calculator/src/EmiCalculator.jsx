import { useMemo, useState } from "react";
import { calculateEmi, validateField, LIMITS } from "./emi.js";
import "./styles.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function EmiCalculator() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("9");
  const [tenure, setTenure] = useState("20");
  const [unit, setUnit] = useState("years"); // "years" | "months"
  const [touched, setTouched] = useState({});

  const tenureMonthsRaw = useMemo(() => {
    const n = Number(tenure);
    if (tenure.trim() === "" || !Number.isFinite(n)) return tenure;
    return String(unit === "years" ? n * 12 : n);
  }, [tenure, unit]);

  const errors = {
    amount: validateField("amount", amount),
    rate: validateField("rate", rate),
    tenure: validateField("tenureMonths", tenureMonthsRaw),
  };
  const isValid = !errors.amount && !errors.rate && !errors.tenure;

  const result = useMemo(
    () => (isValid ? calculateEmi(Number(amount), Number(rate), Number(tenureMonthsRaw)) : null),
    [isValid, amount, rate, tenureMonthsRaw]
  );

  const show = (name) => touched[name] && errors[name];
  const blur = (name) => () => setTouched((t) => ({ ...t, [name]: true }));

  return (
    <section className="emi" aria-labelledby="emi-title">
      <h1 id="emi-title">Loan EMI calculator</h1>

      <div className="emi-grid">
        <form className="emi-form" noValidate onSubmit={(e) => e.preventDefault()}>
          <Field
            id="amount"
            label="Loan amount (₹)"
            value={amount}
            onChange={setAmount}
            onBlur={blur("amount")}
            error={show("amount")}
            hint={`${inr.format(LIMITS.amount.min)} to ${inr.format(LIMITS.amount.max)}`}
          />
          <Field
            id="rate"
            label="Interest rate (% per year)"
            value={rate}
            onChange={setRate}
            onBlur={blur("rate")}
            error={show("rate")}
            hint={`${LIMITS.rate.min}% to ${LIMITS.rate.max}%`}
            inputMode="decimal"
          />
          <div className="field">
            <label htmlFor="tenure">Tenure</label>
            <div className="tenure-row">
              <input
                id="tenure"
                inputMode="numeric"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                onBlur={blur("tenure")}
                aria-invalid={!!show("tenure")}
                aria-describedby="tenure-msg"
              />
              <select
                aria-label="Tenure unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                <option value="years">years</option>
                <option value="months">months</option>
              </select>
            </div>
            <p id="tenure-msg" className={show("tenure") ? "msg error" : "msg"} role={show("tenure") ? "alert" : undefined}>
              {show("tenure") || "1 to 360 months (30 years)"}
            </p>
          </div>
        </form>

        <div className="emi-result" aria-live="polite">
          {result ? (
            <>
              <p className="label">Monthly EMI</p>
              <p className="big">{inr.format(result.emi)}</p>
              <dl>
                <div>
                  <dt>Total interest</dt>
                  <dd>{inr.format(result.totalInterest)}</dd>
                </div>
                <div>
                  <dt>Total payment</dt>
                  <dd>{inr.format(result.totalPayment)}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="empty">Fix the highlighted fields to see your EMI.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, value, onChange, onBlur, error, hint, inputMode = "numeric" }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={`${id}-msg`}
      />
      <p id={`${id}-msg`} className={error ? "msg error" : "msg"} role={error ? "alert" : undefined}>
        {error || hint}
      </p>
    </div>
  );
}
