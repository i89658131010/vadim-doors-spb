// ============================================================
//  КОНТАКТЫ И РЕКВИЗИТЫ — ВСЁ, ЧТО НУЖНО ВПИСАТЬ, НАХОДИТСЯ ЗДЕСЬ
// ============================================================

export const SITE = {
  name: 'Давыдов Вадим Николаевич',
  shortName: 'Вадим Давыдов',
  phoneDisplay: '+7 (963) 328-73-82',
  phoneHref: 'tel:+79633287382',

  // TODO: впишите Telegram без @, например 'vadim_doors'.
  // Пока здесь пусто, кнопки Telegram ведут на номер телефона в Telegram (t.me/+7963...).
  telegramUsername: '',

  // Опционально: WhatsApp. Оставьте false, если не нужен.
  // Если включите — кнопка появится в контактах (без логотипа, только текстом).
  whatsappEnabled: false,

  // TODO: юридические данные для футера и Политики конфиденциальности.
  legalStatus: 'Самозанятый', // или 'ИП'
  inn: '[УКАЗАТЬ ИНН]',
  email: '[УКАЗАТЬ EMAIL]',

  hours: 'Ежедневно с 09:00 до 21:00',
  area: 'Санкт-Петербург и Ленинградская область',
}

export const telegramHref = SITE.telegramUsername
  ? `https://t.me/${SITE.telegramUsername}`
  : 'https://t.me/+79633287382'

export const whatsappHref = 'https://wa.me/79633287382'

// Путь к картинкам из public/ с учётом base: './'
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
