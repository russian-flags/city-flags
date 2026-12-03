const search = document.querySelector('#search');
const region = document.querySelector('#region');
const grid = document.querySelector('#grid');
const template = document.querySelector('#card');
const status = document.querySelector('#count');

function normalize(text) {
  return text.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
}

for (const name of [...new Set(flags.map(flag => flag.region))].sort((a, b) => a.localeCompare(b, 'ru'))) {
  region.add(new Option(name, name));
}

function render() {
  const query = normalize(search.value);
  const cards = document.createDocumentFragment();
  for (const flag of flags) {
    if (region.value && region.value !== flag.region) continue;
    const names = [flag.nameRu, flag.nameEn, flag.slug, flag.code, ...flag.aliases];
    if (!names.some(name => normalize(name).includes(query))) continue;

    const card = template.content.cloneNode(true);
    card.querySelector('img').src = flag.file;
    card.querySelector('h2').textContent = flag.nameRu;
    card.querySelector('p').textContent = flag.region;
    const [download, source] = card.querySelectorAll('a');
    download.href = flag.file;
    download.download = flag.slug + '.svg';
    source.href = flag.source;
    cards.append(card);
  }
  status.textContent = cards.childElementCount
    ? 'Найдено флагов: ' + cards.childElementCount
    : 'Флагов по этому запросу нет. Попробуйте другое название или регион.';
  grid.replaceChildren(cards);
}

search.addEventListener('input', render);
region.addEventListener('change', render);
render();
