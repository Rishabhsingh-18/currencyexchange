import { useState } from "react";
import useCurrencyInfo from "../customhooks/useCurrencyInfo";
import bgImg from "../assets/download1.jpg";

function Input() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");

  const rates = useCurrencyInfo(from);

  const currencyOptions = Object.keys(rates); // ✅ FROM API

  const convertedAmount = rates[to]
    ? (amount * rates[to]).toFixed(2)
    : "0.00";

  const swapCurrency = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="bg-white/90 backdrop-blur-md w-[360px] p-6 rounded-xl">

        <h2 className="text-2xl font-semibold text-center text-blue-400 mb-6">
          Currency Exchanger
        </h2>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-full mb-4 px-3 py-2 border rounded-lg"
        />
    <label class="text-sm text-gray-600 mb-1 block">
  from
</label>
        {/* FROM */}
        <select
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="w-full mb-3 px-3 py-2 border rounded-lg"
        >
          {currencyOptions.map((curr) => (
            <option key={curr} value={curr}>
              {curr}
            </option>
          ))}
        </select>

        {/* Swap */}
        <div className="flex justify-center my-3">
          <button
            onClick={swapCurrency}
            className="w-12 h-12 rounded-full bg-blue-700 text-white text-xl
                       flex items-center justify-center hover:bg-blue-800 transition"
          >
            ⇄
          </button>
        </div>

        {/* TO */}
        <label className="text-sm text-gray-600 mb-1 block">
  To
</label>
        <select
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="w-full mb-4 px-3 py-2 border rounded-lg"
        >
          {currencyOptions.map((curr) => (
            <option key={curr} value={curr}>
              {curr}
            </option>
          ))}
        </select>
    <label class="text-sm text-yellow-600 mb-1 block">
  OUTPUT
</label>
        <p className="text-center text-lg font-semibold">
          Converted Amount:
          <span className="text-blue-700 ml-2">{convertedAmount}</span>
        </p>

      </div>
    </div>
  );
}

export default Input;