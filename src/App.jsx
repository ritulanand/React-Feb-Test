import React, { useEffect, useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
  const [data, setData] = useState([]);
  const [filtereddata, setFilteredData] = useState([]);

  const url = 'https://jsonplaceholder.typicode.com/users';

  function debounce(fn, delay) {
    let timer = 0;
    return function (...args) {
      clearTimeout(timer); 
      timer = setTimeout(() => {
        fn.apply(this, args);
      }, delay);
    };
  }

  const debouncedfilter = debounce((value) => {
    const result = data.filter((d) =>
      d.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(result);
  }, 1000);

  useEffect(() => {
    debouncedfilter(text);
  }, [text, debouncedfilter]);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const data = await fetch(url);
        const response = await data.json();
        setData(response);
      } catch (err) {
        console.log(err);
      }
    };
    fetchdata();
  }, []);

  return (
    <div>
      <h2>search filter</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {filtereddata.map((d) => (
        <table key={d.id}>
          <tr>
            <td>
              {d.name}
              </td>
            </tr>
        </table>
      ))}
    </div>
  );
}
