# Публикация: Яндекс Игры и Telegram Mini App

## Что уже подготовлено в коде
- Автоопределение платформы: `web` / `yandex` / `telegram` (можно принудить через `?platform=yandex` или `?platform=telegram`).
- Инициализация SDK:
  - Яндекс: `https://yandex.ru/games/sdk/v2`
  - Telegram Mini App: `https://telegram.org/js/telegram-web-app.js`
- Ревард-реклама:
  - Яндекс: используется `yaSdk.adv.showRewardedVideo`
  - Telegram: ожидается ваш хук `window.showTelegramRewardedAd()` (должен вернуть `boolean` или `Promise<boolean>`)
- Для Яндекса отправляются сигналы `GameplayAPI.start/stop` во время игры.

## 1) Публикация в Яндекс Игры
1. Соберите ZIP одной командой:

```bash
./scripts/build-yandex-zip.sh
```

Архив будет создан в `dist/yandex-game.zip`.
2. В консоли Яндекс Игр создайте игру и загрузите ZIP.
3. Проверьте запуск через `?platform=yandex`.
4. Для реварда используйте текущую кнопку `+2 жизни за рекламу` (уже подключена к `showRewardedVideo`).
5. Пройдите модерацию.

## 2) Публикация в Telegram Mini App
1. Разместите проект на HTTPS-домене (например: Vercel/Netlify/GitHub Pages).
2. Через BotFather настройте Mini App URL вашего бота.
3. В Telegram Mini App откройте игру и проверьте `?platform=telegram`.
4. В проект уже добавлен `tg-adapter.js` с функцией `window.showTelegramRewardedAd`.
5. Подключите реального ad-провайдера через хук:

```js
window.__telegramRewardedProvider = async function () {
  // Вернуть true только если пользователь досмотрел рекламу
  return true;
};
```

6. Протестируйте сценарии:
- запуск/пауза при сворачивании
- кнопка `+2 жизни за рекламу`
- управление и UI на мобильном экране

## Рекомендации перед релизом
- Добавить `manifest` и иконки для Web App.
- Прогнать Lighthouse mobile/performance.
- Добавить обработку сетевых ошибок для рекламы (повторный показ кнопки уже есть).
