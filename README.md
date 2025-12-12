# Nostalgia

Повноцінний застосунок для збереження та відображення думок на карті світу.

## Технології

- Vite + React + TypeScript
- TailwindCSS
- InstantDB (для збереження думок)
- Google Maps JavaScript API
- Мультимовність (українська / англійська)

## Встановлення

1. Встановіть залежності:
```bash
npm install
```

2. Створіть файл `.env` на основі `.env.example`:
```bash
cp .env.example .env
```

3. Заповніть змінні оточення в файлі `.env`:
- `VITE_GOOGLE_MAPS_API_KEY` - отримайте з [Google Cloud Console](https://console.cloud.google.com/)
- `VITE_INSTANTDB_APP_ID` та `VITE_INSTANTDB_API_KEY` - отримайте з [InstantDB](https://instantdb.com)

## Налаштування Google Maps API

1. Перейдіть до [Google Cloud Console](https://console.cloud.google.com/)
2. Створіть новий проєкт або виберіть існуючий
3. Увімкніть **Maps JavaScript API** та **Street View Static API**
4. Створіть API ключ у розділі "Credentials"
5. Обмежте ключ за доменом (для безпеки) або залиште без обмежень для розробки
6. Скопіюйте ключ у файл `.env` як `VITE_GOOGLE_MAPS_API_KEY`

4. Запустіть сервер розробки:
```bash
npm run dev
```

## Налаштування InstantDB

1. Створіть акаунт на [InstantDB](https://instantdb.com)
2. Створіть новий проєкт
3. Додайте схему:
```json
{
  "thoughts": {
    "id": "string",
    "placeId": "string",
    "text": "string",
    "createdAt": "number"
  }
}
```
4. Скопіюйте App ID та API Key в `.env` файл

## Структура проєкту

```
src/
  components/
    Map.tsx              # Головний компонент карти
    PlaceSelector.tsx     # Селектор місць
    ThoughtModal.tsx     # Модальне вікно для додавання думок
    Sticker.tsx          # Компонент стікерів на карті
    LanguageSwitcher.tsx # Перемикач мов
    StreetViewModal.tsx  # Модальне вікно Street View
  data/
    places.json          # JSON з місцями
  db/
    instant.ts           # Налаштування InstantDB
  i18n/
    index.ts             # Інтернаціоналізація
  App.tsx                # Головний компонент
  main.tsx               # Точка входу
```

## Функціонал

- ✅ Повноекранна Google Map
- ✅ Маркери місць з JSON
- ✅ Стікери-картки з думками (5 пастельних кольорів)
- ✅ Селектор місць з анімацією камери
- ✅ Street View у модальному вікні
- ✅ Додавання думок (до 200 символів)
- ✅ Збереження думок в InstantDB
- ✅ Мультимовність (UA/EN)
- ✅ Збереження мови в localStorage

## Додавання нових місць

Додайте нові місця у файл `src/data/places.json`:

```json
{
  "id": "unique_id",
  "name_ua": "Назва українською",
  "name_en": "Name in English",
  "lat": 50.123,
  "lng": 30.123,
  "street_view": "https://www.google.com/maps/..."
}
```

## Ліцензія

MIT

