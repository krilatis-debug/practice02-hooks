import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);

  function addTwoWrong() {
    setCount(count + 1);
    setCount(count + 1);
    console.log('Після наївного setCount:', count);
  }

  function addTwoRight() {
    setCount(c => c + 1);
    setCount(c => c + 1);
    console.log('Після функційного setCount:', count);
  }

  return (
    <section>
      <h2>Лічильник: {count}</h2>
      <button onClick={() => setCount(c => c - 1)}>−1</button>{' '}
      <button onClick={() => setCount(c => c + 1)}>+1</button>{' '}
      <button onClick={addTwoWrong}>+2 (наївно)</button>{' '}
      <button onClick={addTwoRight}>+2 (функційна форма)</button>{' '}
      <button onClick={() => setCount(0)}>Скинути</button>
    </section>
  );
}