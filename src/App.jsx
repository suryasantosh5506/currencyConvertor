import { useEffect, useState } from "react";
import "./App.css";
import InputBox from "./components/InputBox";

function App() {
  const [currencyValue, setCurrencyValue] = useState(0);
  const [convertedCurrency, setConvertedCurrency] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [options, setOptions] = useState([]);
  const [currencies, setCurrencies] = useState({});

  const currencyDetails = async () => {
    let response = await fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`,
    );
    const data = await response.json();
    return data[from];
  };

  useEffect(() => {
    const getCurrencies = async () => {
      const info = await currencyDetails();
      console.log(info);
      setOptions(Object.keys(info));
      setCurrencies(info);
    };

    getCurrencies();
  }, [from]);

  useEffect(() => {
    if (currencies[to]) {
      setConvertedCurrency(currencyValue * currencies[to]);
    }
  }, [currencyValue, to, currencies]);

  const handleSwap = () => {
    setTo(from);
    setFrom(to);
    setCurrencyValue(convertedCurrency);
    setConvertedCurrency(currencyValue);
  };

  return (
    <div className="container">
      <div className="converter-card">
        <h1>Currency Converter</h1>

        <InputBox
          label="From"
          currencyType={from}
          setCurrencyType={setFrom}
          currencyValue={currencyValue}
          setCurrencyValue={setCurrencyValue}
          options={options}
        />

        <button className="swap-btn" onClick={() => handleSwap()}>
          Swap ⇅
        </button>

        <InputBox
          label="To"
          currencyType={to}
          setCurrencyType={setTo}
          currencyValue={convertedCurrency}
          setCurrencyValue={setConvertedCurrency}
          options={options}
        />
      </div>
    </div>
  );
}

export default App;
