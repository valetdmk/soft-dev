export const FunctionDemo = () => {
  // Функция внутри компонента
  const formatDate = () => {
    return new Date().toLocaleDateString();
  };
  
  const calculateDiscount = (price, percent) => {
    return price - (price * percent / 100);
  };
  
  const formatName = (name) => {
    if (!name) return '';
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  };

  return (
    <div>
      <h2>Демо функций</h2>
      <p>Сегодня: {formatDate()}</p>
      <p>Скидка на 1000 руб: {calculateDiscount(1000, 15)} руб</p>
      <p>Форматированное имя "иван": {formatName("иван")}</p>
    </div>
  );
};

