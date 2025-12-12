#!/bin/bash

# Скрипт для швидкої перевірки налаштувань Google Maps API

echo "🔍 Перевірка Google Maps API налаштувань..."
echo ""

# Перевірити чи існує .env файл
if [ ! -f .env ]; then
    echo "❌ Файл .env не знайдено!"
    exit 1
fi

# Перевірити чи є API ключ
API_KEY=$(grep VITE_GOOGLE_MAPS_API_KEY .env | cut -d '=' -f2)

if [ -z "$API_KEY" ]; then
    echo "❌ VITE_GOOGLE_MAPS_API_KEY не знайдено в .env"
    exit 1
fi

echo "✅ API ключ знайдено: ${API_KEY:0:20}..."
echo ""

# Перевірити довжину ключа (Google API ключі зазвичай ~39 символів)
if [ ${#API_KEY} -lt 30 ]; then
    echo "⚠️  Попередження: API ключ занадто короткий (${#API_KEY} символів)"
fi

echo "📋 Наступні кроки для перевірки:"
echo ""
echo "1. Перевірте чи ключ активний:"
echo "   https://console.cloud.google.com/apis/credentials"
echo ""
echo "2. Перевірте чи billing увімкнено:"
echo "   https://console.cloud.google.com/billing"
echo ""
echo "3. Перевірте чи API увімкнені:"
echo "   https://console.cloud.google.com/apis/library"
echo ""
echo "4. Перевірте Network requests в браузері:"
echo "   DevTools → Network → знайдіть запити до maps.googleapis.com"
echo ""
echo "5. Перевірте консоль браузера для debug інформації"
echo ""

