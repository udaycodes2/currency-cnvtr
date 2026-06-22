import React from 'react'

function InputBox({
    label,
    amount,
    onAmountChange,
    currencyOptions,
    selectedCurrency,
    onCurrencyChange,
    amountDisabled,
    conversion

}){
   
    return(
        <>
        <p>{label}</p>
        <input
          type="number"
          value={amount}
          onChange={(e) => {
            const val = e.target.value
            onAmountChange(val)
            if (typeof conversion === 'function') conversion()
          }}
          disabled={amountDisabled}
        />
        <select
          value={selectedCurrency}
          onChange={(e) => onCurrencyChange(e.target.value)}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>{currency}</option>
          ))}
        </select>
        </>

    )
}

export default InputBox