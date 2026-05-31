import React from "react";

const InputBox = ({
  label,
  currencyType = "usd",
  setCurrencyType,
  currencyValue,
  setCurrencyValue,
  options = [],
}) => {
  return (
    <div className="input-box">
      <label htmlFor="currency">{label}</label>

      <input
        type="number"
        min={0}
        id="currency"
        value={currencyValue}
        onChange={(e) => setCurrencyValue(Number(e.target.value))}
      />

      <select
        value={currencyType}
        onChange={(e) => setCurrencyType(e.target.value)}
      >
        {options.map((currency) => (
          <option key={currency} value={currency}>
            {currency.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
};

export default InputBox;
