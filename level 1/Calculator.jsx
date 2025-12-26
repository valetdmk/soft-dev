export const Calculator = () => {
  const a = 15;
  const b = 7;
  
  return (
    <div>
      <h2>Калькулятор</h2>
      <p>{a} + {b} = {a + b}</p>
      <p>{a} * {b} = {a * b}</p>
      <p>Среднее: {Math.round((a + b) / 2)}</p>
      <p>Остаток от деления: {a % b}</p>
      <p>Случайное число: {Math.random()}</p>
      <p>{a} в степени {b}: {a ** b}</p>
      <p>Минимальное: {Math.min(a, b)}</p>
      <p>Максимальное: {Math.max(a, b)}</p>
    </div>
  );
};