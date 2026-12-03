# City Flags of Russia

[Русская версия](./README.md)

**236 SVG flags from seven regional collections.** Search for a city, settlement or municipality to preview its flag and download the vector file. The catalog gets its images and place names from the `@russian-flags` npm packages.

## Preview and collections

Each row shows one example. Follow a package link to explore the rest of that collection.

| Flag | Place | Collection | Plate code (2 digits) | Flags in collection | npm package |
| --- | --- | --- | --- | ---: | --- |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/arkhangelsk-oblast@1.0.0/dist/flags/arkhangelsk.svg" width="90" alt="Flag of Arkhangelsk"> | Arkhangelsk | Arkhangelsk Oblast | 29 | 13 | [`arkhangelsk-oblast`](https://www.npmjs.com/package/@russian-flags/arkhangelsk-oblast) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/krasnodar-krai@0.1.0/dist/flags/anapa.svg" width="90" alt="Flag of Anapa"> | Anapa | Krasnodar Krai | 23, 93 | 26 | [`krasnodar-krai`](https://www.npmjs.com/package/@russian-flags/krasnodar-krai) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/leningrad-oblast@1.1.0/dist/flags/vyborg.svg" width="90" alt="Flag of Vyborg"> | Vyborg | Leningrad Oblast | 47 | 72 | [`leningrad-oblast`](https://www.npmjs.com/package/@russian-flags/leningrad-oblast) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/moscow-oblast@1.0.0/dist/flags/korolev.svg" width="90" alt="Flag of Korolyov"> | Korolyov | Moscow Oblast | 50, 90 | 74 | [`moscow-oblast`](https://www.npmjs.com/package/@russian-flags/moscow-oblast) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/republic-of-crimea@1.0.0/dist/flags/yalta.svg" width="90" alt="Flag of Yalta"> | Yalta | Crimea | 82 | 16 | [`republic-of-crimea`](https://www.npmjs.com/package/@russian-flags/republic-of-crimea) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/republic-of-tatarstan@1.0.0/dist/flags/agryz.svg" width="90" alt="Flag of Agryz"> | Agryz | Tatarstan | 16 | 24 | [`republic-of-tatarstan`](https://www.npmjs.com/package/@russian-flags/republic-of-tatarstan) |
| <img src="https://cdn.jsdelivr.net/npm/@russian-flags/samara-oblast@1.0.0/dist/flags/zhigulevsk.svg" width="90" alt="Flag of Zhigulyovsk"> | Zhigulyovsk | Samara Oblast | 63 | 11 | [`samara-oblast`](https://www.npmjs.com/package/@russian-flags/samara-oblast) |

## Quick start

Install Node.js 14.14.0 or later and npm, then run

```sh
git clone https://github.com/russian-flags/city-flags.git
cd city-flags
npm ci
npm run build
```

Open `dist/index.html` in your browser. Search, previews and downloads work offline. Following a source link requires an internet connection. To host the catalog, upload the contents of `dist/` to a static web host.

## Find a flag

Enter a full or partial name. Select a collection from the **Регион** dropdown to narrow the results.

| Search term | Result |
| --- | --- |
| `Vyborg` | Выборг, found by its English name |
| `королев` | Королёв, since search treats е and ё as equivalent |
| `Әгерҗе` | Агрыз (Agryz), found by its Tatar name |

Select **Скачать SVG** to download the flag. **Источник** opens the SVG from the exact npm package version used to build the catalog.

## Update a collection

Update the dependency and rebuild to pick up flags from a compatible release. For example, to update the Leningrad Oblast collection, run

```sh
npm update @russian-flags/leningrad-oblast
npm run build
```

Commit the updated [package-lock.json](./package-lock.json) so that `npm ci` installs the same version on the next build.

To add a region, install its package with `npm install @russian-flags/<package-name>`. Add the unscoped package name and Russian region name to `regions` in the build script, then run `npm run build`. [Region list and build script](./build.js)

## Data and licenses

The build reads names, codes and aliases from each package’s `settlements` export and resolves each image through `flags/<slug>`. For example, Vyborg’s flag is available at `dist/flags/leningrad-oblast/vyborg.svg` after the build.

Each collection’s license is included alongside its flags at `dist/flags/<package-name>/LICENSE`. The SVG files retain their original licensing terms.
