// ============================================================
//  ОТПРАВКА ЗАЯВОК
// ============================================================
//  Сейчас заявки НИКУДА не отправляются (демо-режим).
//  Как подключить уведомления в Telegram — см. README_SETUP.md, раздел 3.
//
//  ВАЖНО: токен бота нельзя хранить в коде сайта — его увидит любой посетитель.
//  Правильно: маленький серверный обработчик на российском хостинге
//  (PHP-скрипт на Timeweb/Beget или облачная функция Yandex Cloud),
//  который принимает заявку и пересылает её в бота.
//  Укажите адрес обработчика в LEAD_ENDPOINT.
// ============================================================

export const LEAD_ENDPOINT = '' // например: 'https://ваш-домен.ru/send.php'

export interface Lead {
  name: string
  phone: string
  comment: string
  source: string
}

export async function sendLead(lead: Lead): Promise<{ demo: boolean }> {
  if (!LEAD_ENDPOINT) {
    await new Promise((r) => setTimeout(r, 600))
    return { demo: true }
  }
  const res = await fetch(LEAD_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  })
  if (!res.ok) throw new Error('send failed')
  return { demo: false }
}
