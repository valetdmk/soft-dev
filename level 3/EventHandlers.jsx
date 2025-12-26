import { useState } from 'react';

export const EventHandlers = () => {
  const [text, setText] = useState('');
  const [counter, setCounter] = useState(0);
  
  const handleClick = () => {
    setCounter(counter + 1);
  };
  
  const handleInputChange = (event) => {
    setText(event.target.value);
  };

  const handleReverse = () => {
    const reversedText = text.split('').reverse().join('');
    setText(reversedText);
  }
  
  const handleReset = () => {
    setText('');
    setCounter(0);
  };
  
  return (
    <div>
      <h2>Обработчики событий</h2>
      
      <div>
        <input 
          type="text" 
          value={text}
          onChange={handleInputChange}
          placeholder="Введите текст..."
        />
        <p>Вы ввели: {text}</p>
        <p>Длина: {text.length}</p>
        <button onClick={handleReverse}>Обратить текст</button>
      </div>
      
      <div>
        <button onClick={handleClick}>
          Нажато: {counter} раз
        </button>
        <button onClick={handleReset}>
          Сбросить
        </button>
      </div>
    </div>
  );
};