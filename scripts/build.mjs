import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { plates } from '../artwork/plates.ts';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const check = process.argv.includes('--check');
const rows = JSON.parse(readFileSync('data/cases.json', 'utf8'));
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

// These exercises are editorial pairings, independent of the original posts.
// Keep the short placement key stable when editing the localized text.
const skillPicks = [
  {
    post: '2138740997534212226', key: 'walk',
    slug: 'bs-scroll-journey-website', name: 'Scroll Journey Website',
    task: [
      'Turn three street photos into a scrolling walk from a subway exit to a storefront',
      '用三张街景照片做一个滚动网页，从地铁口一路走到街角小店',
      '用三張街景照片做一個捲動網頁，從捷運出口一路走到街角小店',
    ],
  },
  {
    post: '2138758428969615707', key: 'dots',
    slug: 'bs-one-dot-brand-story', name: 'One Dot Brand Story',
    task: [
      'Start with one dot, count up to a milestone and bring the dots back into your logo',
      '从一个点开始，逐步呈现用户数的增长，再让点阵聚成标志',
      '從一個點開始，逐步呈現使用者人數的成長，再讓點陣聚成標誌',
    ],
  },
  {
    post: '2138746628949639177', key: 'race',
    slug: 'bs-heading-smash-title', name: 'Smash Title',
    task: [
      'Cut from your race introduction to the track name on black just before the start',
      '给赛车解说做片头，起跑前一拍切到黑底赛道名',
      '替賽車解說做片頭，起跑前一拍切到黑底賽道名稱',
    ],
  },
  {
    post: '2138762897509716000', key: 'watch',
    slug: 'bs-hyperframes-technical-drawing-promo', name: 'Technical-Drawing Launch Promo',
    task: [
      'Use drafting lines to label the escape wheel and anchor in a watch mechanism',
      '用工程引线标出腕表机芯里的擒纵轮和擒纵叉',
      '用工程引線標出腕錶機芯裡的擒縱輪和擒縱叉',
    ],
  },
  {
    post: '2138800478729457759', key: 'orbit',
    slug: 'bs-starlit-deck', name: 'Starlit Deck',
    task: [
      'Explain an orbit in three slides covering launch, trajectory and current position',
      '用三页星空主题幻灯片讲清发射、运行轨迹和当前位置',
      '用三頁星空主題投影片說明發射、運行軌跡和目前位置',
    ],
  },
  {
    post: '2138750715749421178', key: 'compare',
    slug: 'bs-motion-clean-kpi-quad-strip', name: 'KPI Quad Strip',
    task: [
      'Time four visual tasks and show how much of the total each one took',
      '记录四项视觉任务的耗时，再用堆叠条展示各自占比',
      '記錄四項視覺任務的耗時，再用堆疊長條圖呈現各自占比',
    ],
  },
];
const skillCopy = [
  ['Try these Skillry Skills', 'We paired each case with a Skill for a new exercise. These suggestions do not describe the original creator’s workflow', 'Case', 'Your next experiment', 'Related Skill'],
  ['用 Skillry 动手试试', '这些 Skill 由编辑为练习挑选，原作者的实际做法请看对应原帖', '案例', '动手练习', '相关 Skill'],
  ['用 Skillry 動手試試', '這些 Skill 由編輯為練習挑選，原作者的實際做法請看對應原文', '案例', '動手練習', '相關 Skill'],
];
for (const field of ['slug', 'key', 'post']) {
  assert.equal(new Set(skillPicks.map((p) => p[field])).size, skillPicks.length);
}
for (const pick of skillPicks) {
  assert(rows.some((row) => row.id === pick.post));
  assert(/^bs-[a-z0-9-]+$/.test(pick.slug) && /^[a-z]+$/.test(pick.key));
  assert.equal(pick.task.length, languages.length);
  for (const task of pick.task) assert(task.trim() && !/[\p{P}\s]$/u.test(task) && !task.includes('|'));
}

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
  const [heading, note, caseLabel, exercise, related] = skillCopy[i];
  function skillLink(pick, placement) {
    const url = skillry('/skills/' + pick.slug, placement + '_' + pick.key);
    return '[' + pick.name + '](' + url + ')';
  }
  const skillTable = [
    '| ' + caseLabel + ' | Skill | ' + exercise + ' |',
    '|:--|:--|:--|',
    ...skillPicks.map((pick) => {
      const title = rows.find((row) => row.id === pick.post)[lang].title;
      return '| [' + title + '](#post-' + pick.post + ') | ' + skillLink(pick, 'picks') + ' | ' + pick.task[i] + ' |';
    }),
  ].join('\n');
  const parts = [
    labels
      .map((label, j) =>
        i === j ? `**${label}**` : `[${label}](./${files[j]})`,
      )
      .join(' · '),
    '# ' + e.title,
    '**' + e.intro + '**',
    `![${e.art}](./artwork/cover.svg)`,
    e.lead,
    '## ' + e.start,
    featured
      .map(
        (id) => `[${rows.find((r) => r.id === id)[lang].title}](#post-${id})`,
      )
      .join(' · '),
    `[${e.browse}](${skillry('/ai-videos', 'hero_hub')}) · [${e.skills}](${skillry('/skills/output/video', 'hero_skills')})`,
    '> ' + e.note + '\n>\n> ' + e.credit,
    '## ' + heading,
    note,
    skillTable,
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
      const pick = skillPicks.find((p) => p.post === r.id);
      parts.push(
        `<a id="post-${r.id}"></a>\n\n### ${copy.title}`,
        `[@${r.author}](https://x.com/${r.author}/status/${r.id}) · ${e.kinds[kinds.indexOf(r.kind)]} · ${r.posted.slice(0, 10)}`,
        copy.note,
        `**${e.try}**　${copy.exercise}`,
        ...(pick ? [related + ' · ' + skillLink(pick, 'case')] : []),
      );
    }
  }
  const body = parts.join('\n\n') + '\n';
  for (const [, anchor] of body.matchAll(/\]\(#([\w-]+)\)/g))
    assert(body.includes(`id="${anchor}"`));
  assert.equal((body.match(/https:\/\/x\.com\//g) ?? []).length, rows.length);
  assert.equal((body.match(/\/skills\/bs-/g) ?? []).length, skillPicks.length * 2);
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
