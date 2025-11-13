# Лабораторная работа №7. jQuery – сравнительный анализ

## Скриншоты работы интерактивных элементов

<img width="1893" height="910" alt="image" src="https://github.com/user-attachments/assets/b8e84301-d325-416b-b2af-afdaab90fc5c" />

<img width="1892" height="909" alt="image" src="https://github.com/user-attachments/assets/2df207f5-00c6-4502-ac2c-7c096e3e69ce" />

<img width="1894" height="905" alt="image" src="https://github.com/user-attachments/assets/8a41a31d-a949-4f97-b862-d1f8162553a7" />

<img width="1896" height="914" alt="image" src="https://github.com/user-attachments/assets/8d31dcf2-f600-412b-bcf1-a2e5efd924e4" />

<img width="1900" height="909" alt="image" src="https://github.com/user-attachments/assets/9fb959d8-4b94-4add-b1aa-6508a1ce111c" />

<img width="1900" height="902" alt="image" src="https://github.com/user-attachments/assets/d46a338b-c440-4704-9519-8d33a3a22dfc" />

## Ответы на вопросы

**1. Какие jQuery-функции использовались?**  
- `$(document).ready()` — ожидание загрузки DOM  
- `.click()` — обработка кликов  
- `.addClass()` / `.removeClass()` — управление классами  
- `.data()` — работа с data-атрибутами  
- `.animate()` — плавная анимация прокрутки  
- `$.get()` — AJAX-запросы  
- jQuery UI: `.draggable()`, `.datepicker()`  

**2. Что показалось быстрее/проще — jQuery или чистый JS?**  
- jQuery проще для быстрого прототипирования: короткий и лаконичный синтаксис, меньше кода для кроссбраузерности.  
- Vanilla JS с современными методами (`classList`, `fetch`, `scrollIntoView`) чуть более многословен, но полностью нативен и независим от библиотек.  

**3. Что из этого вы бы оставили, если писали современный сайт?**  
- В современных проектах чаще используют чистый JS с современными стандартами и CSS-анимации.  
- jQuery можно оставить только для устаревших плагинов или быстрого прототипирования, но новые сайты обычно обходятся без него.
