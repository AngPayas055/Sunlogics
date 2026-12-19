import { useState, useEffect } from "react";
export const services = [
  "Residential Solar",
  "Commercial Solar",
  "Battery Storage",
  "Electrical Services",
];
function Bar({
  label,
  value,
  max,
  unit,
}: {
  label: string;
  value: number;
  max: number;
  unit: string;
}) {
  return (
    <div className="bar">
      <div className="flex justify-between">
        {label}
        <strong>
          {unit === "$" ? "$" : ""}
          {value.toLocaleString("en-AU", { maximumFractionDigits: 2 })}
          {unit === "$" ? "" : unit}
        </strong>
      </div>
      <div>
        <div style={{ width: (max ? (100 * value) / max : 0) + "%" }} />
      </div>
    </div>
  );
}
export function Calculator() {
  const [values, set] = useState([240, 22, 6.6, 10, 0.32]);
  const [bill, use, size, capacity, rate] = values;
  const solar = size * 4.2,
    direct = Math.min(use * 0.4, solar);
  const stored = Math.min(capacity, solar - direct, (use - direct) / 0.9);
  const savings = Math.min(
    bill * 12,
    365 * ((direct + stored * 0.9) * rate + (solar - direct - stored) * 0.05),
  );
  return (
    <section id="savings" className="split">
      <div>
        <small>Solar calculator</small>
        <h2>What could you save?</h2>
        {[
          "Monthly bill (AUD)",
          "Daily use (kWh)",
          "Solar size (kW)",
          "Battery (kWh)",
          "Tariff (AUD/kWh)",
        ].map((label, i) => {
          const max = [2000, 200, 50, 100, 2][i],
            step = [1, 0.1, 0.1, 0.1, 0.01][i];
          const update = (v: number) =>
            set(
              values.map((old, j) =>
                i === j ? Math.min(max, Math.max(0, v)) : old,
              ),
            );
          return (
            <div className="control" key={label}>
              <label className="flex items-center justify-between">
                {label}
                <input
                  onFocus={(e) => e.target.select()}
                  className="w-28"
                  type="number"
                  min="0"
                  max={max}
                  step="any"
                  value={values[i]}
                  onChange={(e) => update(+e.target.value)}
                />
              </label>
              <input
                aria-label={label + " slider"}
                type="range"
                min="0"
                max={max}
                step={step}
                value={values[i]}
                onChange={(e) => update(+e.target.value)}
              />
            </div>
          );
        })}
      </div>
      <div className="dark rounded-3xl result">
        <small>Illustrative savings &middot; AUD</small>
        <h2 className="text-yellow-300">
          ${Math.round(savings).toLocaleString("en-AU")} <span>/ year</span>
        </h2>
        <p>
          ${(savings / 12).toFixed(2)} per month &middot;{" "}
          {bill ? Math.round((savings / (bill * 12)) * 100) : 0}% reduction
        </p>
        <Bar label="Monthly bill before" value={bill} max={bill} unit="$" />
        <Bar
          label="With solar"
          value={Math.max(0, bill - savings / 12)}
          max={bill}
          unit="$"
        />
        <Bar
          label="Annual generation"
          value={solar * 365}
          max={Math.max(solar, use) * 365}
          unit=" kWh"
        />
        <Bar
          label="Annual usage"
          value={use * 365}
          max={Math.max(solar, use) * 365}
          unit=" kWh"
        />
        <p className="mt-6">
          Simple payback &middot;{" "}
          {savings
            ? ((size * 1000 + capacity * 900) / savings).toFixed(1) + " years"
            : "Unavailable"}
        </p>
        <details className="my-6">
          <summary>Calculation assumptions</summary>4.2 kWh per kW daily.
          Daytime demand is 40% of use. Surplus charges the battery once a day
          at 90% round-trip efficiency before export at $0.05/kWh. Savings
          capped at the bill. Model costs are $1,000/kW plus $900/kWh storage.
          Excludes fixed fees, incentives, finance, shading and degradation.
        </details>
        <a className="cta" href="#quote">
          Request a personalised quote ↗
        </a>
      </div>
    </section>
  );
}
export function Quote({ request }: { request: { index: number } }) {
  const [choices, check] = useState([0]);
  const [error, warn] = useState("");
  useEffect(() => {
    check([request.index]);
    set(false);
    warn("");
  }, [request]);
  const [done, set] = useState(false);
  return (
    <section className="dark split" id="quote">
      <div>
        <small>Independent concept</small>
        <h2>Get a free quote.</h2>Demo only. No details are saved or sent to
        Sunlogics.
      </div>
      {done ? (
        <div role="status">
          Demo complete. No enquiry was sent.
          <br />
          <button className="cta mt-6" onClick={() => set(false)}>
            Start again
          </button>
        </div>
      ) : (
        <form
          autoComplete="off"
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!choices.length) {
              warn("Select at least one service.");
              return;
            }
            e.currentTarget.reset();
            check([0]);
            set(true);
          }}
        >
          {[
            "Full name",
            "Email",
            "Phone number",
            "Suburb or postcode",
            "Monthly bill (AUD)",
          ].map((l, i) => (
            <label key={l}>
              {l}
              <input
                required
                type={["text", "email", "tel", "text", "number"][i]}
                min="0"
                step="any"
                onChange={(e) => {
                  const v = e.target.value.trim();
                  e.target.setCustomValidity(
                    !v
                      ? "Complete this field."
                      : i === 2 &&
                          (!/^[+0-9 ()-]+$/.test(v) ||
                            !/^\d{8,15}$/.test(v.replace(/\D/g, "")))
                        ? "Enter a phone number with 8 to 15 digits."
                        : "",
                  );
                }}
              />
            </label>
          ))}
          <label>
            Property type
            <select>
              <option>Residential</option>
              <option>Commercial</option>
            </select>
          </label>
          <fieldset className="col-span-full">
            <legend>Interested services</legend>
            {services.map((s, i) => (
              <label className="inline-block mr-5" key={s}>
                <input
                  type="checkbox"
                  checked={choices.includes(i)}
                  onChange={(e) => {
                    check(
                      e.target.checked
                        ? [...choices, i]
                        : choices.filter((v) => v !== i),
                    );
                    warn("");
                  }}
                />{" "}
                {s}
              </label>
            ))}
            {error && <p role="alert">{error}</p>}
          </fieldset>
          <button className="cta col-span-full">Submit demo request ↗</button>
        </form>
      )}
    </section>
  );
}
