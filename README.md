# Флаги городов России

[English version](./README.en.md)

**236 SVG-флагов из семи региональных коллекций.** Каталог помогает найти флаг города, посёлка или муниципалитета, посмотреть его и скачать в векторном формате. Изображения и варианты названий поступают из npm-пакетов `@russian-flags`.

## Превью и коллекции

В каждой строке показан один флаг из коллекции. По ссылке на пакет можно посмотреть, какие ещё населённые пункты в неё входят.

| Флаг | Населённый пункт | Коллекция | Автокод (2 цифры) | Всего флагов | Пакет npm |
| --- | --- | --- | --- | ---: | --- |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/arkhangelsk-oblast@1.0.0/dist/flags/arkhangelsk.svg" width="90" alt="Флаг города Архангельск"> | Архангельск | Архангельская область | 29 | 13 | [`arkhangelsk-oblast`](https://www.npmjs.com/package/@russian-flags/arkhangelsk-oblast) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/krasnodar-krai@0.1.0/dist/flags/anapa.svg" width="90" alt="Флаг города Анапа"> | Анапа | Краснодарский край | 23, 93 | 26 | [`krasnodar-krai`](https://www.npmjs.com/package/@russian-flags/krasnodar-krai) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/leningrad-oblast@1.1.0/dist/flags/vyborg.svg" width="90" alt="Флаг города Выборг"> | Выборг | Ленинградская область | 47 | 72 | [`leningrad-oblast`](https://www.npmjs.com/package/@russian-flags/leningrad-oblast) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/moscow-oblast@1.0.0/dist/flags/korolev.svg" width="90" alt="Флаг города Королёв"> | Королёв | Московская область | 50, 90 | 74 | [`moscow-oblast`](https://www.npmjs.com/package/@russian-flags/moscow-oblast) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/republic-of-crimea@1.0.0/dist/flags/yalta.svg" width="90" alt="Флаг города Ялта"> | Ялта | Крым | 82 | 16 | [`republic-of-crimea`](https://www.npmjs.com/package/@russian-flags/republic-of-crimea) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/republic-of-tatarstan@1.0.0/dist/flags/agryz.svg" width="90" alt="Флаг города Агрыз"> | Агрыз | Татарстан | 16 | 24 | [`republic-of-tatarstan`](https://www.npmjs.com/package/@russian-flags/republic-of-tatarstan) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/samara-oblast@1.0.0/dist/flags/zhigulevsk.svg" width="90" alt="Флаг города Жигулёвск"> | Жигулёвск | Самарская область | 63 | 11 | [`samara-oblast`](https://www.npmjs.com/package/@russian-flags/samara-oblast) |

## Быстрый старт

Для сборки нужны Node.js 14.14.0 или новее и npm.

```sh
git clone https://github.com/russian-flags/city-flags.git
cd city-flags
npm ci
npm run build
```

Откройте `dist/index.html` в браузере. Поиск, просмотр и скачивание работают локально. Интернет нужен для перехода к исходному файлу на CDN. Для размещения каталога на статическом хостинге загрузите туда содержимое `dist/`.

## Как найти флаг

Введите название целиком или его часть. Если хотите ограничить поиск одной коллекцией, выберите её в поле «Регион».

| Что ввести | Что найдётся |
| --- | --- |
| `Vyborg` | Выборг по английскому названию |
| `королев` | Королёв с учётом вариантов «е» и «ё» |
| `Әгерҗе` | Агрыз по татарскому названию |

Кнопка **«Скачать SVG»** сохраняет файл выбранного флага. Ссылка **«Источник»** открывает тот же SVG из версии npm-пакета, с которой собран каталог.

## Как обновить коллекцию

Чтобы получить новые флаги из совместимой версии пакета, обновите зависимость и пересоберите каталог. Например, для Ленинградской области выполните

```sh
npm update @russian-flags/leningrad-oblast
npm run build
```

Сохраните изменения в [package-lock.json](./package-lock.json), чтобы при следующем запуске `npm ci` установилась та же версия.

Чтобы подключить новый регион, установите его пакет командой `npm install @russian-flags/<имя-пакета>` и добавьте в таблицу `regions` имя пакета без префикса и русское название региона. Затем запустите `npm run build`. [Список регионов и код сборки](./build.js)

## Данные и лицензии

Сборка читает названия, коды и варианты написания из экспорта `settlements`. Для каждой записи она берёт изображение через `flags/<slug>`. Например, файл Выборга после сборки лежит в `dist/flags/leningrad-oblast/vyborg.svg`.

Условия использования каждой коллекции лежат рядом с её флагами в `dist/flags/<имя-пакета>/LICENSE`. Для SVG действуют условия исходных изображений.
