import { useState, useEffect } from 'react'
import InputBox from "./components/InputBox"
import './App.css'
import useCurrencyInfo from './hooks/useCurrencyInfo'

// variables
function App() {
  // const [num, setNum] = useState(
  const [amount, setAmount] = useState(1) 
  const [currency, setCurrency] = useState("usd") 
  const [toCurrency, setToCurrency] = useState("inr") 
  const [convertedAmount,setConvertedAmount] = useState(0)
  const currencies = [
    "usd",
    "inr",
    "eur"
  ]

  const convert = ()=>{
    setConvertedAmount(amount*rates[toCurrency])
  }
   const rates = useCurrencyInfo(currency)

  // auto-convert when amount, currency, toCurrency or rates change
  useEffect(() => {
    const a = parseFloat(amount) || 0
    const rate = rates && rates[toCurrency] ? rates[toCurrency] : 1
    setConvertedAmount(a * rate)
  }, [amount, currency, toCurrency, rates])
  
  const swap = () =>{
    setCurrency(toCurrency)
    setToCurrency(currency)
    // DOUBT CLEARED
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }
  const options = Object.keys(rates)

  return (
    <>

        <h1>Currency Converter</h1>
      
          <InputBox 
          label="From"
          amount={amount}
          onAmountChange={setAmount}
          currencyOptions={options}
          selectedCurrency={currency}
          onCurrencyChange={setCurrency}
          amountDisabled={false}
          conversion={convert}

       
          />
      
          <InputBox 
          label="To"
          amount={convertedAmount}
          onAmountChange={setConvertedAmount}
          currencyOptions={options}
          selectedCurrency={toCurrency}
          onCurrencyChange={setToCurrency}
          amountDisabled={true}
          conversion={NaN}
       
          />
        
         
           <div>you typed {amount} </div> 

            <button
            onClick={convert}
            >convert</button>   
            <button
            onClick={swap}>swap</button> 
            
            
              
            


    <div/>
    </>
  )
}

export default App
