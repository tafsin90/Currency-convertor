import React, { useEffect, useState } from 'react'

function Converter() {

  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("BDT");
  const [curr, setCurr] = useState([]);
  const [result, setResult] = useState(0);

  const api_key = import.meta.env.VITE_API_KEY;

  // const url = `https://api.currencyapi.com/v3/latest?apikey=cur_live_xxHQwjjG1ff5wMJIsMmd9z9p8O8svGAm0vjiuCP6&base_currency=${fromCurrency}&currencies=${toCurrency}`

  // const url = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json';

  // const returnUrl = async () => {
  //   let res = await fetch(url);
  //   // console.log(res);
  //   let data = await res.json();
  //   console.log(data);

  //   // console.log(data.data.ADA); 

  // }
  // returnUrl();

  useEffect(() => {
    const currency = async () => {
      try {
        let res = await fetch(`https://api.currencyapi.com/v3/currencies?apikey=${api_key}`);
        let data = await res.json();
        setCurr(Object.keys(data.data));
      }
      catch (err) {
        console.log(err);

      }
    };
    currency();
  }, []);

  const convert = async () => {
    try {
      let res = await fetch(`https://api.currencyapi.com/v3/latest?apikey=${api_key}&base_currency=${fromCurrency}&currencies=${toCurrency}`);
      let data = await res.json();
      const rate = data.data[toCurrency].value;
      const convertedRate = amount * rate;
      setResult(convertedRate.toFixed(2));
    }
    catch (err) {
      console.log(err);
    }
  }


  const handleFrom = (e) => {
    setFromCurrency(e.target.value)
  }
  const handleTo = (e) => {
    setToCurrency(e.target.value);
  }
  const handleFocus = () => {
    if (amount === 0) {
      setAmount('');
    }
  }




  return (
    <div className='all'>

      <div className='main-container'>
        <div className='from'>
          <select className='from-select'
            value={fromCurrency}
            onChange={handleFrom}
          >
            {/* <option className='from-option'>
                USD
              </option> */}
            {curr.map((item) => (
              <option className='from-option'
                key={item}
                value={item}>
                {item}
              </option>
            )
            )}
          </select>
          <input className='from-input'
            type='number'
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            onFocus={handleFocus}
          ></input>
        </div>

        <div className='to-text'>To</div>

        <div className='to'>
          <select className='to-select'
            value={toCurrency}
            onChange={handleTo}
          >
            {/* <option className='to-option'>
                BDT
              </option> */}
            {curr.map((item) => (
              <option className='to-option'
                key={item}
                value={item}>
                {item}
              </option>
            )
            )}
          </select>
          <input className='to-input'
            type="text"
            value={result}
            readOnly
             />
        </div>
      </div>

      <button className='button'
        onClick={convert}
        >
        Convert
      </button>


    </div>
  )
}

export default Converter