import React from 'react';

function InputBox({ label, amount, currencyOptions, onAmountChange, onCurrencyChange, selectCurrency, amountDisabled }) {
  return (
    <div className="relative w-full">
      <label className="text-gray-600 text-sm">{label}</label>
      <div className="flex flex-row w-full items-center justify-between mt-2">
        <input
          type="number"
          value={amount}
          onChange={onAmountChange}
          className="w-2/3 h-10 px-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
          disabled={amountDisabled}
        />
        <select
          value={selectCurrency}
          onChange={onCurrencyChange}
          className="w-1/3 h-10 px-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;