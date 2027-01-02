import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { plates } from '../artwork/plates.ts';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const check = process.argv.includes('--check');
const rows = JSON.parse(readFileSync('data/cases.json', 'utf8'));
const review = JSON.parse(readFileSync('data/source-review.json', 'utf8'));
const topics = ['motion', 'games', 'spaces', 'science', 'tools', 'reviews'];
const kinds = ['report', 'showcase', 'relay', 'opinion', 'uncertain'];
const languages = ['en', 'zh', 'zh-tw'];
const files = ['README.md', 'README.zh-CN.md', 'README.zh-TW.md'];
const labels = ['English', '简体中文', '繁體中文'];
const media = JSON.parse(readFileSync('data/media.json', 'utf8'));
const featured = [
  '2138985934985327035',
  '2138996490949242986',
  '2138978800562311375',
  '2138982084782051809',
  '2138972477401248095',
  '2138993111816876234',
];
const links = new Set();
const ids = new Set();
const authors = new Set();
for (const row of rows) {
  assert.match(row.id, /^\d{19}$/);
  assert(!ids.has(row.id), row.id);
  ids.add(row.id);
  assert.match(row.author, /^\w{1,15}$/);
  authors.add(row.author.toLowerCase());
  const millis = Number((BigInt(row.id) >> 22n) + 1288834974657n);
  assert.equal(
    Math.floor(millis / 60000),
    Date.parse(row.posted) / 60000,
    row.id,
  );
  assert(topics.includes(row.topic) && kinds.includes(row.kind));
  for (const lang of languages) {
    for (const key of ['title', 'note', 'exercise']) {
      const value = row[lang][key];
      assert(value?.trim() && !/[\p{P}\s]$/u.test(value), value);
      assert(!/[<>\n\[\]|]|https?:|@|\/Users\//.test(value), value);
    }
  }
}
const attachments = Object.entries(review.directVideoOrGIF);
const clips = attachments.reduce((total, [id, n]) => {
  assert(ids.has(id) && Number.isInteger(n) && n > 0);
  if (!review.originalMedia.includes(id)) return total;
  const references = Object.keys(review.referenceVideos[id] ?? {}).length;
  assert(references < n);
  return total + n - references;
}, 0);
for (const [id, to] of Object.entries(review.sameMedia)) {
  assert(ids.has(id) && ids.has(to) && id !== to && !review.sameMedia[to]);
}
for (const id of [
  ...review.unavailable,
  ...review.stillOnly,
  ...Object.keys(review.contextOnly),
  ...Object.keys(review.origin),
])
  assert(ids.has(id));
const selected = new Set(review.originalMedia);
assert.equal(selected.size, review.originalMedia.length);
for (const id of selected) {
  const row = rows.find((r) => r.id === id);
  assert(row && !['relay', 'uncertain'].includes(row.kind));
  assert(
    !review.contextOnly[id] && !review.sameMedia[id] && !review.origin[id],
  );
  assert(!review.stillOnly.includes(id) && !review.unavailable.includes(id));
}
const albums = review.originalMedia.filter(
  (id) => !review.directVideoOrGIF[id],
).length;
// Keep the research trail, but don't count unrelated reaction GIFs as projects.
const notes = rows.filter((r) => review.contextOnly[r.id] !== 'reaction-gif');
const live = notes.filter((r) => !review.unavailable.includes(r.id)).length;
const attached = notes.filter((r) => review.directVideoOrGIF[r.id]).length;
function emit(file, body) {
  if (check)
    assert.equal(readFileSync(file, 'utf8') === body, true, `Stale ${file}`);
  else writeFileSync(file, body);
}
const panels = plates.map(
  (layers, i) =>
    `<svg x="${i * 490}" y="0" width="480" height="280" viewBox="0 0 480 280">${layers.map(({ d, fill, stroke }) => `<path fill="${fill}"${stroke ? ` stroke="${stroke}"` : ''} d="${d}"/>`).join('')}</svg>`,
);
emit(
  'artwork/cover.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1460 280" width="1460" height="280"><title>City, data and optics</title>${panels.join('')}</svg>\n`,
);

assert.deepEqual(new Set(Object.keys(media)), selected);
const hashes = new Set();
const works = rows
  .filter((r) => selected.has(r.id))
  .flatMap((row) => {
    const items = media[row.id];
    for (const item of items) {
      assert.match(item.hash, /^[a-f0-9]{16}$/);
      assert(!hashes.has(item.hash));
      for (const title of item.titles ?? []) {
        assert(
          title.trim() && !/[<>\n\[\]|]|https?:|@|[\p{P}\s]$/u.test(title),
        );
      }
      hashes.add(item.hash);
      assert(Number.isFinite(item.seconds) && item.seconds >= 0);
    }
    const videos = items.filter((x) => x.seconds);
    assert.equal(
      videos.length,
      (review.directVideoOrGIF[row.id] ?? 0) -
        Object.keys(review.referenceVideos[row.id] ?? {}).length,
    );
    if (videos.length > 1)
      assert(videos.every((v) => v.titles?.length === languages.length));
    return (videos.length ? videos : [items[0]]).map((item, index) => ({
      row,
      item,
      rank: index ? -1 : featured.indexOf(row.id),
    }));
  });
assert.equal(works.length, clips + albums);
const picks = works.filter((w) => w.rank >= 0).sort((a, b) => a.rank - b.rank);
assert.equal(picks.length, featured.length);
const source = (r) => 'https://x.com/' + r.author + '/status/' + r.id;
const mediaRoot = 'https://media.skillry.dev/';
const editions = [
  {
    title: 'Awesome Grok 5',
    credit:
      'Includes projects that used Grok 5 alongside other tools and in model comparisons. Creators own their work. Skillry has not independently verified the results',
    topics: [
      'Motion and sound',
      'Games',
      '3D worlds',
      'Engineering',
      'Developer tools',
      'Comparisons',
    ],
    kinds: [
      'Post report',
      'Showcase',
      'Stream recap',
      'Opinion',
      'Model unconfirmed',
    ],
    audit: `${live} source posts retrieved · ${attached} with direct video or GIF attachments · Gallery selection of ${clips} clips and ${albums} photo posts`,
    status: [
      'Original unavailable',
      'Same footage',
      'Model or attribution unclear',
      'Still frame only',
      'Media source',
    ],
    try: 'Try this',
    browse: 'Browse the gallery on Skillry',
    data: 'Data',
    contribute: 'Contributing',
  },
  {
    title: 'Awesome Grok 5 实践案例',
    credit: '收录使用 Grok 5 的项目，包括多模型对比和搭配其他工具完成的作品。作品归原作者所有，结果未经 Skillry 独立验证',
    topics: [
      '动效与声音',
      '游戏',
      '三维场景',
      '工程实验',
      '开发工具',
      '对照评测',
    ],
    kinds: ['帖子记录', '展示帖', '直播转述', '个人观点', '模型存疑'],
    audit: `实取 ${live} 条原帖 · ${attached} 条直接附有视频或动图 · 作品墙精选 ${clips} 段视频和 ${albums} 组图片`,
    status: ['原帖已失效', '相同画面', '模型或归属存疑', '仅静帧', '媒体来源'],
    try: '动手试试',
    browse: '在 Skillry 浏览全部作品',
    data: '案例数据',
    contribute: '参与维护',
  },
  {
    title: 'Awesome Grok 5 實作案例',
    credit: '收錄使用 Grok 5 的專案，包括多模型比較及搭配其他工具完成的作品。作品歸原作者所有，結果未經 Skillry 獨立驗證',
    topics: [
      '動態與聲音',
      '遊戲',
      '3D 場景',
      '工程實驗',
      '開發工具',
      '對照評測',
    ],
    kinds: ['貼文紀錄', '展示貼文', '直播轉述', '個人觀點', '模型存疑'],
    audit: `取得 ${live} 則原文 · ${attached} 則直接附有影片或動圖 · 作品牆精選 ${clips} 段影片和 ${albums} 組圖片`,
    status: [
      '原文已失效',
      '相同畫面',
      '模型或歸屬存疑',
      '僅靜態畫面',
      '媒體來源',
    ],
    try: '動手試試',
    browse: '在 Skillry 瀏覽所有作品',
    data: '案例資料',
    contribute: '參與維護',
  },
];

for (const [i, e] of editions.entries()) {
  const lang = languages[i];
  function skillry(place, video) {
    const prefix = i === 0 ? '' : '/' + lang;
    const query = new URLSearchParams({
      utm_source: 'github',
      utm_medium: 'readme',
      utm_campaign: 'awesome_grok5',
      utm_content: lang.replace('-', '_') + '_' + place,
    });
    // Keep the case key out of attribution. Only the player needs its X ID.
    assert(!/\d{8}/.test(query.toString()));
    assert(!links.has(query.get('utm_content')));
    links.add(query.get('utm_content'));
    if (video) {
      assert.match(video, /^p\d{19}-0$/);
      query.set('video', video);
    }
    return 'https://skillry.dev' + prefix + '/ai-videos/grok-5?' + query;
  }
  const caption = [
    `${clips} videos · ${albums} photo sets`,
    `${clips} 段视频 · ${albums} 组图片`,
    `${clips} 段影片 · ${albums} 組圖片`,
  ][i];
  const how = [
    'Featured covers open in Skillry · Durations link to silent videos · Authors link to X',
    '点精选封面在 Skillry 播放 · 点时长看无声视频 · 点作者看 X 原帖',
    '點選精選封面在 Skillry 播放 · 點選時長看無聲影片 · 點選作者看 X 原文',
  ][i];
  function html(value) {
    return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
      .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  }
  function card({ row, item, rank }) {
    const title = item.titles?.[i] ?? row[lang].title;
    const key = 'grok-5/' + item.hash;
    const cover =
      mediaRoot +
      'cdn-cgi/image/width=480,height=270,quality=80,fit=cover,format=auto/' +
      key +
      '.webp';
    const url = item.seconds ? mediaRoot + key + '.w1280.mp4' : source(row);
    const type = item.seconds
      ? '▶ ' +
        Math.floor(item.seconds / 60) +
        ':' +
        String(item.seconds % 60).padStart(2, '0')
      : ['Photos', '图集', '圖集'][i] + ' × ' + media[row.id].length;
    if (rank >= 0) {
      assert(item.seconds > 0);
      const target = skillry('pick_' + (rank + 1), 'p' + row.id + '-0');
      return [
        '<td width="33%" valign="top">',
        `<a href="${html(target)}"><img src="${cover}" alt="" width="480"><br><strong>${html(title)}</strong></a><br>`,
        `<a href="${url}">${type}</a> · <a href="${source(row)}">𝕏 @${row.author}</a>`,
        '</td>',
      ].join('\n');
    }
    return `[![${title}](${cover})](${url})<br>**${title}**<br>[${type}](${url}) · [𝕏 @${row.author}](${source(row)})`;
  }
  function featuredGrid() {
    const lines = ['<table>'];
    for (let n = 0; n < picks.length; n += 3) {
      lines.push('<tr>', ...picks.slice(n, n + 3).map(card), '</tr>');
    }
    return [...lines, '</table>'].join('\n');
  }
  function grid(items) {
    const lines = ['| | | |', '|:--|:--|:--|'];
    for (let n = 0; n < items.length; n += 3) {
      const cells = items.slice(n, n + 3).map(card);
      while (cells.length < 3) cells.push('');
      lines.push('| ' + cells.join(' | ') + ' |');
    }
    return lines.join('\n');
  }
  const groups = topics
    .map((topic, j) => ({
      topic,
      name: e.topics[j],
      items: works
        .filter((w) => w.rank < 0 && w.row.topic === topic)
        .sort((a, b) => Date.parse(b.row.posted) - Date.parse(a.row.posted)),
    }))
    .filter((g) => g.items.length);
  const archive = [
    `Notes on ${notes.length} posts`,
    `${notes.length} 条案例笔记`,
    `${notes.length} 則案例筆記`,
  ][i];
  const parts = [
    labels
      .map((label, j) =>
        i === j ? `**${label}**` : `[${label}](./${files[j]})`,
      )
      .join(' · '),
    '# ' + e.title,
    `**[${e.browse} ↗](${skillry('gallery')})** · ${caption}`,
    featuredGrid(),
    how,
    groups
      .map((g) => `[${g.name}](#${g.topic})`)
      .concat(`[${archive}](#notes)`)
      .join(' · '),
  ];
  for (const g of groups) {
    parts.push(`<a id="${g.topic}"></a>\n\n## ${g.name}`, grid(g.items));
  }
  parts.push(
    '<a id="notes"></a>\n\n## ' + archive,
    '[' + e.audit + '](./data/source-review.json)',
    '> ' + e.credit,
    `[${e.data}](./data/cases.json) · [${e.contribute}](./CONTRIBUTING.md)`,
  );
  for (const [j, t] of topics.entries()) {
    const count = notes.filter((r) => r.topic === t).length;
    parts.push(`<details>\n<summary>${e.topics[j]} · ${count}</summary>`);
    for (const r of notes.filter((r) => r.topic === t)) {
      const copy = r[lang];
      const link = review.unavailable.includes(r.id)
        ? '@' + r.author + ' · ' + e.status[0]
        : '[@' + r.author + '](' + source(r) + ')';
      const other = review.sameMedia[r.id];
      const credit = review.origin[r.id];
      const tag = other
        ? '[' + e.status[1] + '](#post-' + other + ')'
        : credit
          ? '[' + e.status[4] + '](' + credit + ')'
          : review.stillOnly.includes(r.id)
            ? e.status[3]
            : review.contextOnly[r.id]
              ? e.status[2]
              : e.kinds[kinds.indexOf(r.kind)];
      parts.push(
        `<a id="post-${r.id}"></a>\n\n### ${copy.title}`,
        `${link} · ${tag} · ${r.posted.slice(0, 10)}`,
        copy.note,
        `**${e.try}**　${copy.exercise}`,
      );
    }
    parts.push('</details>');
  }
  const body = parts.join('\n\n') + '\n';
  for (const [, anchor] of body.matchAll(/\]\(#([\w-]+)\)/g))
    assert(body.includes(`id="${anchor}"`));
  assert.equal((body.match(/<a id="post-/g) ?? []).length, notes.length);
  const gallery = body.split('<a id="notes">')[0];
  assert.equal((gallery.match(/!\[|<img /g) ?? []).length, works.length);
  assert.equal((gallery.match(/<td /g) ?? []).length, picks.length);
  assert.equal((gallery.match(/https:\/\/skillry\.dev\//g) ?? []).length, 1 + picks.length);
  for (const { row } of picks)
    assert(gallery.includes('&amp;video=p' + row.id + '-0"'));
  assert.equal(new Set(gallery.match(/[0-9a-f]{16}\.w1280\.mp4/g)).size, clips);
  for (const r of rows) {
    if (!notes.includes(r)) {
      assert(!body.includes(r.id));
      assert(!selected.has(r.id));
    }
    assert.equal(
      body.includes(source(r)),
      notes.includes(r) && !review.unavailable.includes(r.id),
    );
    assert.equal(gallery.includes(source(r)), selected.has(r.id));
  }
  emit(files[i], body);
}
console.log(
  rows.length,
  'distinct posts,',
  authors.size,
  'accounts,',
  links.size,
  'tracked links',
);
