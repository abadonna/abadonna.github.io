# StripoRama — Pitch Deck (EN, 18+)

Готовый питч-дек для **StripoRama** на английском: 12 слайдов 16:9, PDF + редактируемый исходник.
Ключевые тезисы: *Storyteller, only raunchier* · арт и анимация сделаны человеком, без ИИ · денег не просим — нужна маркетинговая поддержка · есть цензурный режим для стримов.

## Что лежит в папке

| Файл | Что это |
|---|---|
| `striporama-pitch.pdf` | **Готовый PDF** — 12 страниц, 1280×720 (16:9), шрифты встроены, текст ищется/копируется |
| `deck.html` | Исходник дека: вся вёрстка и тексты в одном файле, картинки и шрифты локальные |
| `assets/` | Картинки, которые используются в деке |
| `assets/extras/` | Старые и не вошедшие в деку скриншоты/арты про запас |
| `fonts/`, `fonts.css` | Локальные шрифты (Titan One, Barlow Condensed, DM Sans, Caveat — Google Fonts, SIL OFL) |
| `build.sh` | Пересборка PDF из `deck.html` через headless Chrome |
| `README.md` | Этот файл |

Новые картинки лежат в `assets/` под понятными именами: `story-studio.jpg` (бывший 08.jpg), `step1.jpg`–`step3.jpg`, `levels-reel3.jpg` (061.jpg), `goldfish.jpg` (062.jpg), `censor-mode.jpg` (censor.jpg).

## Структура дека (12 слайдов)

1. **Cover** — логотип, «Storyteller, only raunchier.», метаданные, 18+
2. **01 · The elevator pitch** — суть в одном абзаце + три карточки: механика / твист / крафт
3. **02 · The story** — Джерри Ванкер возвращается и поступает в Nude York Film Academy (кадры: съёмочная площадка + вручение наград)
4. **03 · How it works** — три шага на одном экзамене «Antonio finds a soulmate»: step1 → step2 → step3 + sandbox-бонус
5. **04 · The benchmark** — сравнение со Storyteller: у них «Every story is about death» *(spoilers!)*, у нас «Every story is about life» *(wink, wink.)*
6. **05 · Art & animation** — «Hand-drawn. Hand-animated. Zero AI.» + штамп «NO AI / 100% HUMAN-MADE»
7. **06 · Why it spreads** — почему в неё будут играть и делиться контентом (кадры: Reel 3: Twists In The Script + goldfish)
8. **07 · Streamer-friendly** *(новый)* — «Stream-safe. Still unhinged.»: встроенный censor mode, пиксельная мозаика, шутки остаются; кадр censor.jpg, бейджи LIVE / CENSOR MODE: ON, плитка-мозаика
9. **08 · The studio** — «10+ years in. A returning hero.»: 5 релизов + StripoRama в хронологическом порядке (Metropolis 2017 → Perky 2020 → Jerry Wanker 2023 → Wanton Cove 2024 → Wild Weekend 2026 → StripoRama 2027), без заявлений про «самый крупный релиз»
10. **09 · Where we are** — демо v0.3, живая Steam-страница, релиз 2027; плитка «10+ Years in the industry»
11. **10 · The ask** — «No money needed. Just a megaphone.» + штамп «ZERO funding asked» и 4 пункта маркетинговой поддержки
12. **11 · Contact** — почта, Steam, демо, сайт, QR-код на вишлист

## Как править и пересобирать

1. Отредактируйте текст прямо в `deck.html` (или откройте его в браузере — слайды идут друг за другом).
2. Пересоберите PDF:

   ```bash
   ./build.sh
   ```

   Скрипт использует установленный Google Chrome (или `CHROME=/путь/к chrome ./build.sh`).
   Размер страницы задан в CSS: `@page { size: 1280px 720px; margin: 0; }`.

3. Быстрый предпросмотр одного слайда в браузере: `deck.html?slide=8&bare=1`.

## Важные технические заметки

- **Тени только жёсткие (blur = 0).** Мягкие `box-shadow` Chrome сохраняет в PDF через SMask-маски, которые Apple Preview / PDFKit рисует серыми прямоугольниками. С жёсткими тенями PDF одинаково корректен и в Preview, и в Chrome/PDFium, и в Adobe.
- **Логотип на обложке** — заливка + обводка (`paint-order: stroke fill`), без `background-clip: text`, по той же причине.
- **QR-код** ведёт на `https://store.steampowered.com/app/4478850/StripoRama/` (проверено декодированием).
- **18+**: в деке есть скриншоты с откровенным мультяшным контентом; на слайдах story/how it works/why it spreads — новые кадры от заказчика, на слайде art — более безобидный коллаж.
- **Censor mode слайд** использует `censor.jpg` как есть (белая рамка-«полароид»), чтобы не обрезать облачко с купюрой, выходящее за верхний край кадра.

## Факты и даты (проверено 22.12.2026)

- Steam-страница StripoRama (app 4478850): релиз — 2027, 13 скриншотов, трейлер, демо, разработчик Ktulhu Solutions.
- Браузерное демо: `striporama.games-09b.workers.dev` (версия 0.3).
- Storyteller: релиз 23.03.2023, разработчик Daniel Benmergui, издатель Annapurna Interactive.
- Ktulhu Solutions: 10+ лет в индустрии (по данным заказчика). Релизы на Steam: Metropolis: Lux Obscura (2017), Perky Little Things (2020), Jerry Wanker and the Quest to get Laid (2023), The Allure of Wanton Cove (2024), Wild Weekend (2026), StripoRama (2027, in production).
- Контакты и ссылки взяты с сайта `ktulhusolutions.com`.

Если цифры/даты поменяются (количество скриншотов, дата релиза) — поправьте слайд 10 и строку «Status as of December 2026».

## Git / публикация

Питч добавлен в репозиторий `abadonna.github.io`. После `git push` в ветку `main` GitHub Pages опубликует папку, и материалы станут доступны по адресу `https://ktulhusolutions.com/pitch/striporama/` (включая `striporama-pitch.pdf` и `deck.html`). Репозиторий публичный — учитывайте это, если не хотите выкладывать питч в открытый доступ.
