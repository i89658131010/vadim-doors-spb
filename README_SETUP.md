# Сайт Вадима Давыдова — как пользоваться

Стек: Vite + React + TypeScript + Tailwind CSS + Framer Motion + Lucide. Шрифты (Golos Text, Cormorant Garamond) лежат локально в сборке, внешних запросов нет.

```bash
npm install        # один раз
npm run dev        # локальный просмотр: http://localhost:5173
npm run build      # чистая статика в папку dist/
```

## 1. Фото «До / После»

1. Положите фото в `public/images/portfolio/` (горизонтальные 4:3, ~1600×1200, до 400 КБ; сжать можно на squoosh.app).
2. Откройте `src/data/portfolio.ts`, в нужном кейсе раскомментируйте строки `before:` и `after:` и впишите имена файлов.
3. Там же поправьте тексты «Задача», «Срок», «Что сделано» (сейчас сроки помечены «ПРИМЕР — уточнить»).
4. `git add . && git commit -m "Фото работ" && git push` — GitHub Actions сам пересоберёт и обновит сайт за 1–2 минуты.

Фото мастера: `public/images/vadim-portrait.jpg` (портрет, лицо в верхней трети кадра). Пока файла нет, показывается заглушка.

## 2. ИНН, email, Telegram, статус

Всё в одном файле `src/config.ts`:

| Поле | Что вписать |
|---|---|
| `telegramUsername` | ник без @, например `vadim_doors` |
| `legalStatus` | `Самозанятый` или `ИП` |
| `inn` | ИНН |
| `email` | email для обращений по персональным данным |
| `whatsappEnabled` | `true`, если нужна кнопка WhatsApp |

Цены «от» — `src/data/pricing.ts` (сейчас средние по рынку СПб, источники в комментарии). Ответы FAQ с пометкой «ПРИМЕР» — `src/components/Faq.tsx`.

## 3. Заявки в Telegram (бесплатно)

1. В Telegram напишите @BotFather → `/newbot` → получите токен.
2. Напишите своему боту любое сообщение, затем откройте `https://api.telegram.org/bot<ТОКЕН>/getUpdates` и найдите `chat.id`.
3. Токен **нельзя** класть в код сайта: его увидит любой посетитель. Нужен маленький обработчик на сервере. Самый простой вариант на Timeweb/Beget — файл `send.php` рядом с сайтом:

```php
<?php
$token = 'ТОКЕН'; $chat = 'CHAT_ID';
$d = json_decode(file_get_contents('php://input'), true);
$text = "Заявка с сайта\nИмя: {$d['name']}\nТелефон: {$d['phone']}\n{$d['comment']}";
file_get_contents("https://api.telegram.org/bot$token/sendMessage?" . http_build_query(['chat_id' => $chat, 'text' => $text]));
echo '{"ok":true}';
```

4. В `src/lib/sendLead.ts` впишите адрес: `LEAD_ENDPOINT = 'https://ваш-домен.ru/send.php'`, пересоберите сайт.

Пока `LEAD_ENDPOINT` пустой, форма работает в демо-режиме и честно пишет, что заявка никуда не ушла.

## 4. GitHub Pages — только для показа

Деплой настроен в `.github/workflows/deploy.yml`: каждый push в `main` публикует сайт. В настройках репозитория: Settings → Pages → Source: **GitHub Actions**. Бесплатно это работает только для **публичного** репозитория.

**Важно.** GitHub Pages подходит для демонстрации и согласования макета. Перед запуском рекламы и реальным сбором заявок папку `dist/` нужно перенести на российский хостинг (Timeweb, Beget, Reg.ru): по 152-ФЗ персональные данные граждан РФ должны собираться и храниться на серверах в РФ. Также нужно подать уведомление об обработке ПДн в Роскомнадзор (pd.rkn.gov.ru).

Перенос: `npm run build` → загрузить содержимое `dist/` в папку сайта на хостинге (`public_html`). Пути относительные, всё откроется без правок.
