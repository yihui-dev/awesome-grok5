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
const featured = [
  '2138740997534212226',
  '2138758428969615707',
  '2138744683199185180',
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
const clips = attachments.reduce((total,[id,n]) => {
  assert(ids.has(id) && Number.isInteger(n) && n > 0);
  if (!review.originalMedia.includes(id)) return total;
  const references = Object.keys(review.referenceVideos[id] ?? {}).length;
  assert(references < n);
  return total + n - references;
},0);
for(const [id,to] of Object.entries(review.sameMedia)) {
  assert(ids.has(id) && ids.has(to) && id !== to && !review.sameMedia[to]);
}
for (const id of [...review.unavailable,...review.stillOnly,...Object.keys(review.contextOnly),...Object.keys(review.origin)]) assert(ids.has(id));
const selected = new Set(review.originalMedia);
assert.equal(selected.size, review.originalMedia.length);
for (const id of selected) {
  const row = rows.find((r) => r.id === id);
  assert(row && !['relay', 'uncertain'].includes(row.kind));
  assert(!review.contextOnly[id] && !review.sameMedia[id] && !review.origin[id]);
  assert(!review.stillOnly.includes(id) && !review.unavailable.includes(id));
}
const albums = review.originalMedia.filter((id) => !review.directVideoOrGIF[id]).length;
const live = rows.length - review.unavailable.length;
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

const editions = [
  {
    title: 'Awesome Grok 5',
    intro: `${rows.length} posts by ${authors.size} accounts · A field guide to code, games and moving images`,
    lead: 'How do you check whether a virtual street is walkable, a grain of sand represents a real event or a shutter actually blocks the light? Pick a study below, visit the source and try one small test',
    note: 'Collected on 1 January 2027. Each entry describes a post, including commentary and secondhand accounts. Several posts can concern one project. A clip can show a coded scene or gameplay and does not establish that Grok Imagine generated it. Skillry has not independently reproduced these results',
    credit:
      'Handles credit the posting accounts. Linked media belongs to its respective owners. The illustrations and exercises are original editorial work by Skillry. They are not screenshots or creator prompts',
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
    audit: `${live} source posts retrieved · ${attachments.length} with direct video or GIF attachments · Gallery selection of ${clips} clips and ${albums} photo posts`,
    status: ["Original unavailable", "Same footage", "Model or attribution unclear", "Still frame only", "Media source"],
    try: 'Try this',
    browse: 'Browse AI videos',
    skills: 'Explore video Skills',
    index: 'Browse by topic',
    start: 'Start with three studies',
    data: 'Data',
    contribute: 'Contributing',
    art: 'Original illustrations of a city, a flow of grains and a film camera',
  },
  {
    title: 'Awesome Grok 5 实践案例',
    intro: `${authors.size} 个账号的 ${rows.length} 条帖子 · 代码、游戏与动态影像`,
    lead: '街角能不能走进去，沙粒有没有漏算，快门合上能不能挡住光线？从下面挑一条，打开原帖，再自己做一次小实验',
    note: '采集于 2027 年 1 月 1 日。按帖子收录，包含使用感受和直播转述，同一项目可能涉及多条帖子。视频可能记录了代码渲染或游戏操作，仅凭画面无法认定使用了 Grok Imagine。Skillry 未独立复现这些结果',
    credit:
      '署名指发帖账号，原始媒体权利归各自权利人。插图与练习由 Skillry 独立编写，均非原作截图或作者提示词',
    topics: [
      '动效与声音',
      '游戏',
      '三维场景',
      '工程实验',
      '开发工具',
      '对照评测',
    ],
    kinds: ['帖子记录', '展示帖', '直播转述', '个人观点', '模型存疑'],
    audit: `实取 ${live} 条原帖 · ${attachments.length} 条直接附有视频或动图 · 作品墙精选 ${clips} 段视频和 ${albums} 组图片`,
    status: ["原帖已失效", "相同画面", "模型或归属存疑", "仅静帧", "媒体来源"],
    try: '动手试试',
    browse: '浏览 AI 视频',
    skills: '探索视频 Skills',
    index: '按主题浏览',
    start: '从三个案例开始',
    data: '案例数据',
    contribute: '参与维护',
    art: '城市、沙雨和胶片相机的原创图解',
  },
  {
    title: 'Awesome Grok 5 實作案例',
    intro: `${authors.size} 個帳號的 ${rows.length} 則貼文 · 程式碼、遊戲與動態影像`,
    lead: '街角能不能走進去，沙粒有沒有漏算，快門關上能不能擋住光線？從下方挑一則貼文，讀完後自己做個小實驗',
    note: '收集於 2027 年 1 月 1 日。按貼文收錄，包含使用心得和直播轉述，同一專案可能有多則貼文。影片可能記錄了程式渲染或遊戲操作，單憑畫面無法認定使用了 Grok Imagine。Skillry 未獨立重現這些結果',
    credit:
      '署名為發文帳號，原始媒體權利歸各自權利人。插圖與練習由 Skillry 獨立編寫，均非原作截圖或作者提示詞',
    topics: [
      '動態與聲音',
      '遊戲',
      '3D 場景',
      '工程實驗',
      '開發工具',
      '對照評測',
    ],
    kinds: ['貼文紀錄', '展示貼文', '直播轉述', '個人觀點', '模型存疑'],
    audit: `取得 ${live} 則原文 · ${attachments.length} 則直接附有影片或動圖 · 作品牆精選 ${clips} 段影片和 ${albums} 組圖片`,
    status: ["原文已失效", "相同畫面", "模型或歸屬存疑", "僅靜態畫面", "媒體來源"],
    try: '動手試試',
    browse: '瀏覽 AI 影片',
    skills: '探索影片 Skills',
    index: '依主題瀏覽',
    start: '從三個案例開始',
    data: '案例資料',
    contribute: '參與維護',
    art: '城市、沙雨和底片相機的原創圖解',
  },
];

for (const [i, e] of editions.entries()) {
  const lang = languages[i];
  function skillry(path, place) {
    const prefix = i === 0 ? '' : '/' + lang;
    const query = new URLSearchParams({
      utm_source: 'github',
      utm_medium: 'readme',
      utm_campaign: 'awesome_grok5',
      utm_content: lang.replace('-', '_') + '_' + place,
    });
    const url = 'https://skillry.dev' + prefix + path + '?' + query;
    assert(!links.has(url) && !/\d{8}/.test(url));
    links.add(url);
    return url;
  }
  const latest = ['New in this update', '本次新增', '本次新增'][i];
  const newPicks = ['2138759166739243346', '2138817708179558556', '2138964970943455716'];
  const parts = [
    labels
      .map((label, j) =>
        i === j ? `**${label}**` : `[${label}](./${files[j]})`,
      )
      .join(' · '),
    '# ' + e.title,
    '**' + e.intro + '**',
    '['+e.audit+'](./data/source-review.json)',
    `![${e.art}](./artwork/cover.svg)`,
    e.lead,
    '## ' + latest,
    newPicks.map((id) => {
      assert(selected.has(id));
      const row = rows.find((r) => r.id === id);
      return '- [' + row[lang].title + '](#post-' + id + ') · ' + row[lang].note;
    }).join('\n'),
    '## ' + e.start,
    featured
      .map(
        (id) => `[${rows.find((r) => r.id === id)[lang].title}](#post-${id})`,
      )
      .join(' · '),
    `[${e.browse}](${skillry('/ai-videos', 'hero_hub')}) · [${e.skills}](${skillry('/skills/output/video', 'hero_skills')})`,
    '> ' + e.note + '\n>\n> ' + e.credit,
    '## ' + e.index,
    topics
      .map(
        (t, j) =>
          `[${e.topics[j]} · ${rows.filter((r) => r.topic === t).length}](#${t})`,
      )
      .join('　'),
    `[${e.data}](./data/cases.json) · [${e.contribute}](./CONTRIBUTING.md)`,
  ];
  for (const [j, t] of topics.entries()) {
    parts.push(`<a id="${t}"></a>\n\n## ${e.topics[j]}`);
    for (const r of rows.filter((r) => r.topic === t)) {
      const copy = r[lang];
      const link = review.unavailable.includes(r.id)
        ? '@' + r.author + ' · ' + e.status[0]
        : '[@' + r.author + '](https://x.com/' + r.author + '/status/' + r.id + ')';
      const other = review.sameMedia[r.id];
      const credit = review.origin[r.id];
      const tag = other ? '['+e.status[1]+'](#post-'+other+')' :
        credit ? '['+e.status[4]+']('+credit+')' :
        review.stillOnly.includes(r.id) ? e.status[3] :
        review.contextOnly[r.id] ? e.status[2] : e.kinds[kinds.indexOf(r.kind)];
      parts.push(
        `<a id="post-${r.id}"></a>\n\n### ${copy.title}`,
        `${link} · ${tag} · ${r.posted.slice(0, 10)}`,
        copy.note,
        `**${e.try}**　${copy.exercise}`,
      );
    }
  }
  const body = parts.join('\n\n') + '\n';
  for (const [, anchor] of body.matchAll(/\]\(#([\w-]+)\)/g))
    assert(body.includes(`id="${anchor}"`));
  assert.equal((body.match(/https:\/\/x\.com\//g) ?? []).length, rows.length);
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
