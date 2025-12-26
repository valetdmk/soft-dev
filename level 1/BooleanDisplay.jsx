export const BooleanDisplay = () => {
  const isLoggedIn = true;
  const hasPermission = false;
  const score = 85;
  const now = new Date();
  const hour = now.getHours();
  let greeting = "";

  if (hour >= 0 && hour < 6) {
    greeting = "Доброй ночи";
  } else if (hour >= 6 && hour < 12) {
    greeting = "Доброе утро";
  } else if (hour >= 12 && hour < 18) {
    greeting = "Добрый день";
  } else {
    greeting = "Добрый вечер";
  }
  
  return (
    <div>
      <h2>{greeting}!</h2>
      <p>Вход выполнен: {isLoggedIn ? "✅ Да" : "❌ Нет"}</p>
      <p>Есть доступ: {hasPermission && "🔓 Разрешено"}</p>
      <p>Оценка: {score > 90 ? "Отлично" : score > 60 ? "Хорошо" : "Плохо"}</p>
    </div>
  );
};