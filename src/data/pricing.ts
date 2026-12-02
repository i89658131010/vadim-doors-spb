// ============================================================
//  ЦЕНЫ ДЛЯ КАЛЬКУЛЯТОРА
// ============================================================
//  ВНИМАНИЕ: цифры ниже — ПРИМЕРНЫЕ ЗАГЛУШКИ, Вадим их не утверждал.
//  Замените на свои реальные цены (в рублях).
// ============================================================

export type DoorType = 'standard' | 'invisible' | 'sliding' | 'double'

export const doorTypes: { id: DoorType; label: string; hint: string; price: number }[] = [
  { id: 'standard', label: 'Стандартная', hint: 'распашная, одно полотно', price: 3500 },
  { id: 'invisible', label: 'Скрытая Invisible', hint: 'в плоскость со стеной', price: 8000 },
  { id: 'sliding', label: 'Раздвижная', hint: 'купе, пенал, книжка', price: 6000 },
  { id: 'double', label: 'Двустворчатая', hint: 'два полотна, портал', price: 7000 },
]

export type OptionId = 'extensions' | 'dismantle' | 'hardware' | 'trim'

// Цена за одну дверь
export const options: { id: OptionId; label: string; price: number }[] = [
  { id: 'extensions', label: 'Установка доборов', price: 1200 },
  { id: 'dismantle', label: 'Демонтаж старой двери', price: 800 },
  { id: 'hardware', label: 'Врезка скрытых петель / магнитного замка', price: 1500 },
  { id: 'trim', label: 'Подрезка полотна', price: 700 },
]

// Доплата за выезд в Ленинградскую область (один раз на заказ)
export const regionSurcharge = 1500

export const MAX_DOORS = 10
