import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);

const regions = {
  'arkhangelsk-oblast': 'Архангельская область',
  'krasnodar-krai': 'Краснодарский край',
  'leningrad-oblast': 'Ленинградская область',
  'moscow-oblast': 'Московская область',
  'republic-of-crimea': 'Республика Крым',
  'republic-of-tatarstan': 'Республика Татарстан',
  'samara-oblast': 'Самарская область'
};

const output = new URL('./dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output);

const flags = [];
for (const [regionId, region] of Object.entries(regions)) {
  const pkg = '@russian-flags/' + regionId;
  const { settlements } = await import(pkg);
  const manifestPath = require.resolve(pkg + '/package.json');
  const { version } = JSON.parse(await readFile(manifestPath, 'utf8'));
  const directory = new URL('flags/' + regionId + '/', output);
  await mkdir(directory, { recursive: true });
  await copyFile(join(dirname(manifestPath), 'LICENSE'), new URL('LICENSE', directory));

  for (const { slug, nameRu, nameEn, aliases, code } of settlements) {
    const asset = require.resolve(pkg + '/flags/' + slug);
    const file = 'flags/' + regionId + '/' + slug + '.svg';
    await copyFile(asset, new URL(file, output));
    const source = 'https://unpkg.com/' + pkg + '@' + version + '/dist/flags/' + slug + '.svg';
    flags.push({ region, nameRu, nameEn, slug, code, aliases, file, source });
  }
}
flags.sort((a, b) => a.nameRu.localeCompare(b.nameRu, 'ru'));
await writeFile(new URL('flags.js', output), 'const flags = ' + JSON.stringify(flags) + ';\n');
for (const file of ['index.html', 'catalog.js', 'style.css']) {
  await copyFile(new URL('./src/' + file, import.meta.url), new URL(file, output));
}
console.log('Собрано флагов: ' + flags.length + '. Коллекций: ' + Object.keys(regions).length);
