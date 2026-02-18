import { useState, useEffect } from 'react';

function useCurrencyinfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`);
        const data = await response.json();
        setData(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [currency]);

  return { data, loading: Object.keys(data).length === 0 };
}

export default useCurrencyinfo;