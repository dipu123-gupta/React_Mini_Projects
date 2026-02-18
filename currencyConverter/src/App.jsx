import { useState } from "react";
import "./App.css";
import useCurrencyinfo from "./hooks/useCurrencyinfo";
import BackgroundImage from "./assets/bg.jpg";
import InputBox from "./component/input";

function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const { data, loading } = useCurrencyinfo(from);

  const options = data?.rates ? Object.keys(data.rates) : [];

  const convert = (amount, fromCurrency, toCurrency) => {
    if (!amount || !fromCurrency || !toCurrency) return;

    const rateFrom = data?.rates[fromCurrency];
    const rateTo = data?.rates[toCurrency];

    if (rateFrom && rateTo) {
      const convertedAmount = (amount * rateTo) / rateFrom;
      setConvertedAmount(convertedAmount);
    }
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('${BackgroundImage}')`,
      }}
    >
      <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert(amount, from, to);
          }}
        >
          <div className="w-full mb-1">
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              onAmountChange={(e) => setAmount(e.target.value)}
              onCurrencyChange={(e) => setFrom(e.target.value)}
              selectCurrency={from}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div className="relative w-full h-0.5">
            <button
              type="button"
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
              onClick={swap}
            >
              swap
            </button>
          </div>
          <div className="w-full mt-1 mb-4">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              selectCurrency={to}
              onChange={(e) => setTo(e.target.value)}
              onCurrencyChange={(e) => setTo(e.target.value)}
              amountDisabled={true}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
          >
            Convert
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;