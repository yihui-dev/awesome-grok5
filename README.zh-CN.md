[English](./README.md) · **简体中文** · [繁體中文](./README.zh-TW.md)

# Awesome Grok 5 实践案例

**58 个账号的 79 条帖子 · 代码、游戏与动态影像**

![城市、沙雨和胶片相机的原创图解](./artwork/cover.svg)

街角能不能走进去，沙粒有没有漏算，快门合上能不能挡住光线？从下面挑一条，打开原帖，再自己做一次小实验

## 从三个案例开始

[漫步曼哈顿](#post-2138740997534212226) · [把用量画成沙雨](#post-2138758428969615707) · [拆开一台胶片相机](#post-2138744683199185180)

[浏览 AI 视频](https://skillry.dev/zh/ai-videos?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_hero_hub) · [探索视频 Skills](https://skillry.dev/zh/skills/output/video?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_hero_skills)

> 采集于 2027 年 1 月 1 日。按帖子收录，包含使用感受和直播转述，同一项目可能涉及多条帖子。视频可能记录了代码渲染或游戏操作，仅凭画面无法认定使用了 Grok Imagine。Skillry 未独立复现这些结果
>
> 署名指发帖账号，原始媒体权利归各自权利人。插图与练习由 Skillry 独立编写，均非原作截图或作者提示词

## 用 Skillry 动手试试

这些 Skill 由编辑为练习挑选，原作者的实际做法请看对应原帖

| 案例 | Skill | 动手练习 |
|:--|:--|:--|
| [漫步曼哈顿](#post-2138740997534212226) | [Scroll Journey Website](https://skillry.dev/zh/skills/bs-scroll-journey-website?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_picks_walk) | 用三张街景照片做一个滚动网页，从地铁口一路走到街角小店 |
| [把用量画成沙雨](#post-2138758428969615707) | [One Dot Brand Story](https://skillry.dev/zh/skills/bs-one-dot-brand-story?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_picks_dots) | 从一个点开始，逐步呈现用户数的增长，再让点阵聚成标志 |
| [浏览器赛车 Grand Detour](#post-2138746628949639177) | [Smash Title](https://skillry.dev/zh/skills/bs-heading-smash-title?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_picks_race) | 给赛车解说做片头，起跑前一拍切到黑底赛道名 |
| [腕表擒纵机构实验](#post-2138762897509716000) | [Technical-Drawing Launch Promo](https://skillry.dev/zh/skills/bs-hyperframes-technical-drawing-promo?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_picks_watch) | 用工程引线标出腕表机芯里的擒纵轮和擒纵叉 |
| [轨道上的跑车](#post-2138800478729457759) | [Starlit Deck](https://skillry.dev/zh/skills/bs-starlit-deck?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_picks_orbit) | 用三页星空主题幻灯片讲清发射、运行轨迹和当前位置 |
| [八项视觉任务](#post-2138750715749421178) | [KPI Quad Strip](https://skillry.dev/zh/skills/bs-motion-clean-kpi-quad-strip?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_picks_compare) | 记录四项视觉任务的耗时，再用堆叠条展示各自占比 |

## 按主题浏览

[动效与声音 · 27](#motion)　[游戏 · 21](#games)　[三维场景 · 10](#spaces)　[工程实验 · 7](#science)　[开发工具 · 7](#tools)　[对照评测 · 7](#reviews)

[案例数据](./data/cases.json) · [参与维护](./CONTRIBUTING.md)

<a id="motion"></a>

## 动效与声音

<a id="post-2138743424945881331"></a>

### 每个场景一套渲染器

[@poteto](https://x.com/poteto/status/2138743424945881331) · 帖子记录 · 2027-01-01

作者说这些浏览器动画不用外部依赖，每个场景各写了一套引擎

**动手试试**　用 Canvas 画一条轨道，逐步增加物体并记录每帧耗时

<a id="post-2138737894349029794"></a>

### 游戏与场景演示集

[@SpaceXSI](https://x.com/SpaceXSI/status/2138737894349029794) · 展示帖 · 2027-01-01

这组演示把游戏、三维环境和写实光照场景剪在了一起

**动手试试**　挑三个镜头，分别标出实时输入、相机控制与后期剪辑的依据

<a id="post-2138746765754933697"></a>

### 用代码画静帧

[@mattyp](https://x.com/mattyp/status/2138746765754933697) · 帖子记录 · 2027-01-01

帖子展示一组据称全靠代码画出的静帧，记录里没有具体做法

**动手试试**　用五种图形和固定随机种子画海报，导出两次检查能否重现

<a id="post-2138742011629015239"></a>

### 尾焰渲染与照片对照

[@cb_doge](https://x.com/cb_doge/status/2138742011629015239) · 展示帖 · 2027-01-01

展示帖把助推器照片和据称用 Python 渲染的尾焰放在一起，未标明制作者

**动手试试**　叠几组半透明锥体，把外轮廓与自己的草图对照

<a id="post-2138758428969615707"></a>

### 把用量画成沙雨

[@rauchg](https://x.com/rauchg/status/2138758428969615707) · 帖子记录 · 2027-01-01

Rauch 说他把网关的 token 分布画成 WebGL 沙雨，颗粒分箱落下，声音也随之变化

**动手试试**　把模拟数据分进八个槽，累计 100 次后暂停，逐槽核对有没有丢粒

相关 Skill · [One Dot Brand Story](https://skillry.dev/zh/skills/bs-one-dot-brand-story?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_case_dots)

<a id="post-2138804479114039735"></a>

### 重新编排电影感短片

[@AlexFinn](https://x.com/AlexFinn/status/2138804479114039735) · 帖子记录 · 2027-01-01

Alex Finn 说输入了一段模拟短片，并更喜欢修改后的版本

**动手试试**　用自己的片段记录每个镜头的时长，只调整一处运镜节奏

<a id="post-2138741605595283665"></a>

### 从游玩记录到精彩集锦

[@leerob](https://x.com/leerob/status/2138741605595283665) · 帖子记录 · 2027-01-01

作者说游玩射击游戏后又要求剪出集锦，并明确提到有外部音乐

**动手试试**　从自己的游玩录像标记五个事件，列一份前后留量的无声镜头表

<a id="post-2138739444043903102"></a>

### 据称用代码制作的片段

[@XFreeze](https://x.com/XFreeze/status/2138739444043903102) · 展示帖 · 2027-01-01

发帖人称画面由代码生成，没有列出原作者

**动手试试**　先找源文件、渲染帧和渲染器名称，再判断制作流程是否有依据

<a id="post-2138750781759324466"></a>

### 只附一句说明的代码演示

[@naoufal_elh](https://x.com/naoufal_elh/status/2138750781759324466) · 帖子记录 · 2027-01-01

作者给附带的视频标注了纯代码制作，留下的过程信息很少

**动手试试**　为一个简单移动图形附上源码、随机种子和帧率，方便别人核查

<a id="post-2138774662322811178"></a>

### 直播中的网球镜头

[@konemuted](https://x.com/konemuted/status/2138774662322811178) · 直播转述 · 2027-01-01

观众转述了 xQc 直播里展示的一场电影感网球赛

**动手试试**　用一个球和两个标记画发球分镜，各设一个全景和近景

<a id="post-2138791878904746461"></a>

### 从一句场景描述出发

[@XFreeze](https://x.com/XFreeze/status/2138791878904746461) · 帖子记录 · 2027-01-01

帖子说一段简短描述得到约 30 秒的片段，未交代制作方法

**动手试试**　用一句话描述原创场景，拆出三个相机位置

<a id="post-2138479633058480383"></a>

### 自动模式下的骑车鹈鹕

[@akokoi1](https://x.com/akokoi1/status/2138479633058480383) · 模型存疑 · 2026-12-31

作者在 Grok Build 选择了自动模式，只是从动画表现推测模型发生了切换

**动手试试**　记下可见的模型标识，在一圈中的四个位置检查脚与踏板是否接触

<a id="post-2138798014701719643"></a>

### 网球物理拆解

[@konemuted](https://x.com/konemuted/status/2138798014701719643) · 直播转述 · 2027-01-01

直播转述提到为同一场网球赛追加了一段物理拆解

**动手试试**　跟踪玩具球的路径，标出反弹帧与方向变化

<a id="post-2138752676947235035"></a>

### 两天的自定义动画实验

[@cmccoy999](https://x.com/cmccoy999/status/2138752676947235035) · 帖子记录 · 2027-01-01

作者说花了两天测试游戏项目中的自定义动画

**动手试试**　固定一次跳跃的起止位置，比较线性移动与缓动

<a id="post-2138803676957536571"></a>

### 刻意夸张的短片

[@MatthewBerman](https://x.com/MatthewBerman/status/2138803676957536571) · 帖子记录 · 2027-01-01

Matthew Berman 分享了一个刻意追求浮夸效果的短片实验

**动手试试**　列出让画面显得拥挤的剪辑点、惯用元素和转场

<a id="post-2138463606815727797"></a>

### SVG 自行车测试

[@leo114119](https://x.com/leo114119/status/2138463606815727797) · 模型存疑 · 2026-12-31

作者在 Grok 4.7 会话里测试鹈鹕骑车，怀疑后台换了模型

**动手试试**　导出 SVG 检查车轮变换，另行记录界面显示的模型版本

<a id="post-2138752754508304634"></a>

### 一次合并一粒沙

[@hp_arora](https://x.com/hp_arora/status/2138752754508304634) · 帖子记录 · 2027-01-01

帖子引用了合并请求可视化，并提到动效同时带有声音

**动手试试**　重放一份模拟合并记录，确认重复事件 ID 不会多出一粒沙

<a id="post-2138747616242590067"></a>

### 另一次夸张短片实验

[@Joestar_sann](https://x.com/Joestar_sann/status/2138747616242590067) · 帖子记录 · 2027-01-01

另一位作者分享了自己尝试制作浮夸 AI 短片的体验

**动手试试**　数一数两版剪辑在十秒里分别切换了几次视觉焦点

<a id="post-2138760862831665155"></a>

### 人声歌曲实验

[@GrokInsider](https://x.com/GrokInsider/status/2138760862831665155) · 帖子记录 · 2027-01-01

帖子称一次尝试得到了一首 Vocaloid 情歌，没有记录音频制作链路

**动手试试**　用自己的项目分别标明文字、人声合成和编曲的来源

<a id="post-2138781648254628190"></a>

### Blender 助推器捕获镜头

[@leploutos](https://x.com/leploutos/status/2138781648254628190) · 帖子记录 · 2027-01-01

作者说用 Python 在 Blender 里搭起场景，多轮渲染检查，没有导入外部模型

**动手试试**　用两根活动臂和圆柱体做白模，检查接触前后的三帧

<a id="post-2138593867134095460"></a>

### 争抢画笔的动画

[@EthanAI_Lab](https://x.com/EthanAI_Lab/status/2138593867134095460) · 帖子记录 · 2026-12-31

作者描述了一段人和鹈鹕抢画笔的代码动画

**动手试试**　画两条伸手轨迹，让终点在同一帧相遇

<a id="post-2138761193645117775"></a>

### 战马与活动护甲

[@helm20348](https://x.com/helm20348/status/2138761193645117775) · 帖子记录 · 2027-01-01

回复把马匹、护甲及动画都归为模型产出

**动手试试**　把一块护板挂到活动关节上，检查两个极限位置的穿插

<a id="post-2138807670035636271"></a>

### 自写引擎与剪辑

[@BananaXooee](https://x.com/BananaXooee/status/2138807670035636271) · 帖子记录 · 2027-01-01

作者称渲染引擎和片段编排都由同一助手完成

**动手试试**　列出每个镜头的起止帧，导出时逐段检查有没有断帧

<a id="post-2138774546580947356"></a>

### 全代码视频的制作声明

[@siennasianchen](https://x.com/siennasianchen/status/2138774546580947356) · 帖子记录 · 2027-01-01

发帖人称整段视频都由代码制作，现有记录中没有实现细节

**动手试试**　重复渲染同一段十帧测试，对比画面顺序和时间戳

<a id="post-2138801433667571771"></a>

### 一集短动画

[@deepak_twt_](https://x.com/deepak_twt_/status/2138801433667571771) · 直播转述 · 2027-01-01

观众转述直播中出现了约两分钟的动画和后续集数

**动手试试**　在自己的短分镜里追踪同一道具的位置和颜色

<a id="post-2138805871497056461"></a>

### 扑克题材动画

[@deepak_twt_](https://x.com/deepak_twt_/status/2138805871497056461) · 直播转述 · 2027-01-01

同一观众还提到扑克题材动画，可能与前一条属于同一系列

**动手试试**　画座位图，核对切镜前后每个人的视线方向

<a id="post-2138771147223421148"></a>

### 从平面图到二维骨架

[@0xShuuu](https://x.com/0xShuuu/status/2138771147223421148) · 帖子记录 · 2027-01-01

作者介绍了本地 Spine2D 流程，先分出眼睛、头发和脸部图层，再绑定骨骼

**动手试试**　用自己的画稿微微转动头部，检查图层交界处有没有空洞

<a id="games"></a>

## 游戏

<a id="post-2138757094245318975"></a>

### 从录像到角色骨架

[@yunta_tsai](https://x.com/yunta_tsai/status/2138757094245318975) · 帖子记录 · 2027-01-01

作者说从游戏录像入手，先写工具处理角色关节和面部形变

**动手试试**　自己录一段步行动作，在六帧画面里标出髋、膝和脚踝

<a id="post-2138781802521039251"></a>

### 在旧金山街头赛车

[@EthanReidMorro](https://x.com/EthanReidMorro/status/2138781802521039251) · 帖子记录 · 2027-01-01

作者称自己设定初始条件后，智能体团队搭起了一座可赛车的城市

**动手试试**　画一段上坡、坡顶和弯道，检查跟车镜头会不会挡住出口

<a id="post-2138746628949639177"></a>

### 浏览器赛车 Grand Detour

[@nettofarah](https://x.com/nettofarah/status/2138746628949639177) · 帖子记录 · 2027-01-01

作者说这款街机赛车反复试跑过，方向手感、画面和声音都经过调整

**动手试试**　保存一组转向输入，用三档抓地力回放同一个弯道

相关 Skill · [Smash Title](https://skillry.dev/zh/skills/bs-heading-smash-title?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_case_race)

<a id="post-2138738992590041482"></a>

### 逐轮打磨游戏环境

[@parkersmith](https://x.com/parkersmith/status/2138738992590041482) · 帖子记录 · 2027-01-01

开发者分享了游戏环境在多轮迭代中的变化

**动手试试**　固定机位，分三轮只改地形、灯光和道具

<a id="post-2138748042807497119"></a>

### 可玩的航天模拟

[@agrimsingh](https://x.com/agrimsingh/status/2138748042807497119) · 帖子记录 · 2027-01-01

帖子介绍一款由多个智能体协作编写的航天游戏

**动手试试**　用简化轨道实现暂停和回放，检查同一输入的轨迹是否一致

<a id="post-2138501505481421224"></a>

### 钓鱼模拟对照

[@akokoi1](https://x.com/akokoi1/status/2138501505481421224) · 帖子记录 · 2026-12-31

作者用钓鱼模拟比较几款助手，记录了不同的耗时和体验

**动手试试**　先分开评估抛竿距离、咬钩时机和鱼线张力，再比较耗时

<a id="post-2138746436816666768"></a>

### 用 Godot 做卡牌游戏 Ultora

[@fatih](https://x.com/fatih/status/2138746436816666768) · 帖子记录 · 2027-01-01

作者说自己前后发了约 90 条消息，从玩法一直调整到卡面、预告片和字体

**动手试试**　用三张原创卡牌跑完一个回合，记下每一次必要调整

<a id="post-2138748429023252884"></a>

### 海岸赛道的天气变化

[@XFreeze](https://x.com/XFreeze/status/2138748429023252884) · 展示帖 · 2027-01-01

展示帖介绍了带天气和昼夜变化的海岸赛车演示，未列出制作者

**动手试试**　分别在正午和黄昏画同一个弯，比较雨中路缘的辨识度

<a id="post-2138756283415097752"></a>

### 从一座岛扩展成角色扮演游戏

[@nettofarah](https://x.com/nettofarah/status/2138756283415097752) · 帖子记录 · 2027-01-01

作者说 The Lyre of Thaleia 从一座岛扩展出了潜行、近战和海战

**动手试试**　给码头和山顶设计两条路线，验证两条路都能完成同一目标

<a id="post-2138813852632690818"></a>

### 重访童年动作游戏

[@AlexFinn](https://x.com/AlexFinn/status/2138813852632690818) · 帖子记录 · 2027-01-01

Alex Finn 分享了一次尝试重做童年动作游戏的体验，没有受控对照

**动手试试**　自设一个闪避动作，记录按键到第一帧动作的延迟

<a id="post-2138806131896229926"></a>

### 烟花互动沙盒

[@konemuted](https://x.com/konemuted/status/2138806131896229926) · 直播转述 · 2027-01-01

转述提到向 poteto 展示的烟花破坏游戏，引擎信息来自另一层转述

**动手试试**　用抽象粒子比较定时触发和点击触发的扩散范围

<a id="post-2138740271773094078"></a>

### 把手游广告玩法做成可玩原型

[@anishathalye](https://x.com/anishathalye/status/2138740271773094078) · 帖子记录 · 2027-01-01

开发者说从手游广告里的玩法出发，做了带自写 Metal 渲染器的原生 iPhone 游戏

**动手试试**　设计一个二选一岔路，检查画面承诺的奖励与实际得分是否一致

<a id="post-2138773192894530019"></a>

### Three.js 滑板场

[@agrimsingh](https://x.com/agrimsingh/status/2138773192894530019) · 帖子记录 · 2027-01-01

作者展示了一款由多个智能体协作开发的滑板游戏

**动手试试**　搭一个坡道，记录滑板过渡到平地时的接触点

<a id="post-2138743262886396014"></a>

### 单文件恐龙游戏

[@bebuu_ai](https://x.com/bebuu_ai/status/2138743262886396014) · 帖子记录 · 2027-01-01

开发者称这款 Three.js 恐龙恐怖游戏把预告片与声音都打包进一个 HTML 文件

**动手试试**　做一个小型离线场景，分别统计几何、贴图和脚本的体积

<a id="post-2138811636408529049"></a>

### 带可破坏物件的动作关卡

[@DannyLimanseta](https://x.com/DannyLimanseta/status/2138811636408529049) · 帖子记录 · 2027-01-01

作者介绍了一个 Three.js 动作关卡，包含坠落的吊灯和可破碎的玻璃

**动手试试**　只测试一个下落的道具，重开关卡后检查它是否复位

<a id="post-2138780582855467465"></a>

### 城市巨兽演示片段

[@vishalsingh2972](https://x.com/vishalsingh2972/status/2138780582855467465) · 展示帖 · 2027-01-01

展示帖放出纽约场景的游戏片段，现有记录无法确认是否有可玩版本

**动手试试**　看演示时把运镜和可观察到的玩家输入分别标注

<a id="post-2138753684049662173"></a>

### 聚会游戏和预告片

[@fewshott](https://x.com/fewshott/status/2138753684049662173) · 帖子记录 · 2027-01-01

作者说为朋友做了一款聚会游戏，项目还包含带旁白的预告片

**动手试试**　用三个镜头说明一条原创规则，再请新玩家试一轮

<a id="post-2138573624848355564"></a>

### 没有模型标识的坦克对战

[@GuchuanChen](https://x.com/GuchuanChen/status/2138573624848355564) · 模型存疑 · 2026-12-31

帖子提到短时获得权限并测试坦克对战，没有明确写出所用模型

**动手试试**　保存模型选择界面和回放种子，再记录一场模拟对局的结果

<a id="post-2138810850987389094"></a>

### 直播中的 Chomp Kart

[@konemuted](https://x.com/konemuted/status/2138810850987389094) · 直播转述 · 2027-01-01

观众转述 xQc 展示了一款通过收集小物体不断成长的游戏

**动手试试**　画出圆形玩家的转弯半径随尺寸变化的曲线

<a id="post-2138816600707129409"></a>

### 从战略地图切到驾驶舱

[@mandarjog](https://x.com/mandarjog/status/2138816600707129409) · 帖子记录 · 2027-01-01

帖子介绍了一款沙漠策略原型，既能采集资源也能驾驶飞行器

**动手试试**　切换地图视角和载具视角，核对坐标能否保持一致

<a id="post-2138816470952112132"></a>

### 把掌机世界搬进三维空间

[@rdoar4](https://x.com/rdoar4/status/2138816470952112132) · 帖子记录 · 2027-01-01

发帖人说花一天时间把童年掌机游戏做成了三维项目

**动手试试**　自画一张小型格子地图，挤出立体地形后检查路径连通性

<a id="spaces"></a>

## 三维场景

<a id="post-2138740997534212226"></a>

### 漫步曼哈顿

[@JasonBud](https://x.com/JasonBud/status/2138740997534212226) · 帖子记录 · 2027-01-01

JasonBud 称这座可漫游的城市有地铁入口和室内空间，连脚手架也参照了施工许可

**动手试试**　先给一个路口的四栋楼分配地址，测试从人行道进门时会不会穿墙

相关 Skill · [Scroll Journey Website](https://skillry.dev/zh/skills/bs-scroll-journey-website?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_case_walk)

<a id="post-2138740206299681126"></a>

### 从旧照片找回一座岛

[@fredrikalindh](https://x.com/fredrikalindh/status/2138740206299681126) · 帖子记录 · 2027-01-01

作者说借助 14 张档案照片重建了曾祖父生活过的岛屿与房屋

**动手试试**　在两张获授权的照片上标出共同地标，把靠推测补出的部分单独着色

<a id="post-2138761560747331621"></a>

### 在已有引擎里搭场景

[@Gsimone](https://x.com/Gsimone/status/2138761560747331621) · 帖子记录 · 2027-01-01

开发者说要在 Overdrive 里按既有引擎规范和美术方向制作场景物体

**动手试试**　给一个道具限定三角面数和材质色板，放进目标引擎检查

<a id="post-2138771864453296311"></a>

### 从走拍视频搭出办公室

[@fredrikalindh](https://x.com/fredrikalindh/status/2138771864453296311) · 帖子记录 · 2027-01-01

作者说根据一段视频重建办公室，模型和纹理都用代码生成

**动手试试**　拍一间自己可使用的空房，量一面墙，留一帧专门检验还原效果

<a id="post-2138800478729457759"></a>

### 轨道上的跑车

[@nima_owji](https://x.com/nima_owji/status/2138800478729457759) · 帖子记录 · 2027-01-01

帖子介绍了带小游戏的三维 Starman 轨道追踪器

**动手试试**　画出三个带时间戳的样本位置，标出插值路段

相关 Skill · [Starlit Deck](https://skillry.dev/zh/skills/bs-starlit-deck?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_case_orbit)

<a id="post-2138756600773189946"></a>

### 回复里的龙模型

[@poteto](https://x.com/poteto/status/2138756600773189946) · 帖子记录 · 2027-01-01

简短回复展示了一条据称由 Grok 5 制作的龙，过程细节有限

**动手试试**　为原创生物画三视图，缩小到图标尺寸检查轮廓

<a id="post-2138771866114203885"></a>

### 用三维模型规划公寓

[@fredrikalindh](https://x.com/fredrikalindh/status/2138771866114203885) · 个人观点 · 2027-01-01

办公室项目的延伸讨论提出把同一思路用于公寓布局

**动手试试**　量出门宽，比较两套布局在开门后的通行空间

<a id="post-2138798111850156096"></a>

### 修复旧项目的三维模型

[@pwnies](https://x.com/pwnies/status/2138798111850156096) · 帖子记录 · 2027-01-01

开发者说用另一套流程快速修正了旧游戏项目里的三维模型

**动手试试**　修复一张网格前后，对比法线、尺寸和缺面

<a id="post-2138773022118969383"></a>

### 沙虫模型

[@fredrikalindh](https://x.com/fredrikalindh/status/2138773022118969383) · 帖子记录 · 2027-01-01

回复仅把沙虫的制作归给助手，其余场景不在声明范围内

**动手试试**　在场景清单中分开标注生成物件和手工物件

<a id="post-2138793330519560228"></a>

### 单张图片搭出场景

[@tejashaveridev](https://x.com/tejashaveridev/status/2138793330519560228) · 帖子记录 · 2027-01-01

作者描述了把一张生成图作为美术参考，再重建三维场景的流程

**动手试试**　对齐地平线与两个消失点，再移动镜头检查原图看不到的区域

<a id="science"></a>

## 工程实验

<a id="post-2138762897509716000"></a>

### 腕表擒纵机构实验

[@JonasBadalic](https://x.com/JonasBadalic/status/2138762897509716000) · 帖子记录 · 2027-01-01

作者说先为同轴擒纵机构做基准仿真，再对照多种方案，最后做了放大模型

**动手试试**　画出一次走时的关键位置，逐步标注齿轮与拨杆的接触点

相关 Skill · [Technical-Drawing Launch Promo](https://skillry.dev/zh/skills/bs-hyperframes-technical-drawing-promo?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_case_watch)

<a id="post-2138744683199185180"></a>

### 拆开一台胶片相机

[@EmilioSchwaiger](https://x.com/EmilioSchwaiger/status/2138744683199185180) · 展示帖 · 2027-01-01

转发的演示展示了据称由 67 个零件组成的旁轴相机，从镜头一路追踪光线到胶片

**动手试试**　把镜头、快门和胶片画在同一轴上，检查关上快门后哪些光线会被挡住

<a id="post-2138809885504774353"></a>

### 从芯片推近到硅原子

[@sonuv_dev](https://x.com/sonuv_dev/status/2138809885504774353) · 展示帖 · 2027-01-01

展示帖介绍了一段从整颗 GPU 一路推进到原子尺度的可视化

**动手试试**　给三张逐级放大的示意图加比例尺，逐次核对单位

<a id="post-2138748895568269358"></a>

### 四足机器人仿真

[@BrandonBark](https://x.com/BrandonBark/status/2138748895568269358) · 帖子记录 · 2027-01-01

帖子展示了用建模与仿真流程搭建的四足机器人

**动手试试**　画出慢走时四只脚的接地时段，逐帧统计落地数量

<a id="post-2138809114188804338"></a>

### 带实时物理的房屋

[@mattyapro](https://x.com/mattyapro/status/2138809114188804338) · 直播转述 · 2027-01-01

直播转述提到一栋带实时物理的房屋，过程中有人在线协助

**动手试试**　堆几块积木，轻推后记下每块重新静止的时间

<a id="post-2138795761139855543"></a>

### 拼回杂志跨页

[@TeslaSpaceXSI](https://x.com/TeslaSpaceXSI/status/2138795761139855543) · 展示帖 · 2027-01-01

帖子介绍了一种按边缘匹配打乱纸条、还原旧杂志跨页的做法

**动手试试**　把自己的插画切成十二条打乱，按相邻关系正确的数量评分

<a id="post-2138744056725295451"></a>

### 芯片实验的对照组

[@SharmaBits](https://x.com/SharmaBits/status/2138744056725295451) · 帖子记录 · 2027-01-01

工程师说为一项持续多天的实验另设了一组独立对照

**动手试试**　列出固定变量，给每组对照标明基准

<a id="tools"></a>

## 开发工具

<a id="post-2138741377047372157"></a>

### 换掉日常编程助手

[@poteto](https://x.com/poteto/status/2138741377047372157) · 个人观点 · 2027-01-01

poteto 说她在自己的项目里试过之后，把日常开发和多智能体任务都换到了 Grok

**动手试试**　拿同一个小工单做对照，记录各自需要几次人工纠正

<a id="post-2138489386841108546"></a>

### 重新检查代码库

[@jon](https://x.com/jon/status/2138489386841108546) · 帖子记录 · 2026-12-31

Jon 说在其他助手参与开发数周后，这次复查又发现了重复逻辑和冲突

**动手试试**　只读列出疑似重复的函数、调用点和合并前要跑的测试

<a id="post-2138779654622240770"></a>

### iOS 家庭自动化接入

[@leerob](https://x.com/leerob/status/2138779654622240770) · 帖子记录 · 2027-01-01

开发者记录了接入家庭监控设备时两款助手给出的不同回应

**动手试试**　用公开接口文档模拟设备，测试离线和重新连接时的界面

<a id="post-2138805698943230454"></a>

### 带命令行的 Rust 建模器

[@mweinbach](https://x.com/mweinbach/status/2138805698943230454) · 帖子记录 · 2027-01-01

这个三维建模应用把命令行、MCP 接口和问题反馈放进同一套流程

**动手试试**　分别用界面和命令行创建立方体，对比导出的几何数据

<a id="post-2138752669044912411"></a>

### 跨项目开发冲刺

[@nettofarah](https://x.com/nettofarah/status/2138752669044912411) · 个人观点 · 2027-01-01

作者说几天内做了多款游戏、提交了代码并处理了团队积压问题

**动手试试**　在一次短迭代里分开记录提交、审核和合并的变更

<a id="post-2138755227503186037"></a>

### 清点智能体工作区

[@LuxVeritasAeter](https://x.com/LuxVeritasAeter/status/2138755227503186037) · 帖子记录 · 2027-01-01

作者在换模型时先检查旧助手、记忆和技能是否仍然有用

**动手试试**　只读列出最近使用时间和依赖，把不确定的条目标为待审

<a id="post-2138811278646775897"></a>

### 复查待运行的实验

[@SharmaBits](https://x.com/SharmaBits/status/2138811278646775897) · 帖子记录 · 2027-01-01

工程师说在执行前请另一款助手交叉检查了三组待运行实验

**动手试试**　用模拟计划检查缺失输入与输出路径冲突，保持执行关闭

<a id="reviews"></a>

## 对照评测

<a id="post-2138745027358831032"></a>

### 前端开发者的试用笔记

[@rauchg](https://x.com/rauchg/status/2138745027358831032) · 个人观点 · 2027-01-01

Rauch 在早期试用中尤其看重视觉判断、WebGPU、动画和数据分析

**动手试试**　用同一份数据和标签做静态图与交互图，对照可读性

<a id="post-2138748614071693506"></a>

### 推理设置与测试覆盖

[@davis7](https://x.com/davis7/status/2138748614071693506) · 个人观点 · 2027-01-01

Davis 说在自己的试用里，提高推理档位后助手做了更多验证

**动手试试**　给定同一份补丁，记录每次能发现哪些预埋的测试失败

<a id="post-2138764319924060214"></a>

### 两种不同的回应

[@petergyang](https://x.com/petergyang/status/2138764319924060214) · 个人观点 · 2027-01-01

Peter Yang 把两款助手的回复放在一起，称其中一款拒绝了任务

**动手试试**　选一个普通任务，把追问、拒绝和完成分别记下来

<a id="post-2138772126899577036"></a>

### 跨任务盲测

[@mikepat711](https://x.com/mikepat711/status/2138772126899577036) · 帖子记录 · 2027-01-01

帖子比较四款助手的写作、游戏开发和 SVG 齿轮组等小任务

**动手试试**　隐去模型名，先评齿轮转向和齿位对齐，再读解释

<a id="post-2138797753681809422"></a>

### 细节与等待时间

[@davis7](https://x.com/davis7/status/2138797753681809422) · 个人观点 · 2027-01-01

Davis 比较了单线程和多智能体流程在三维细节与耗时上的差别

**动手试试**　限定时长，统计两个场景里摆放正确的指定物件数量

<a id="post-2138750715749421178"></a>

### 八项视觉任务

[@leploutos](https://x.com/leploutos/status/2138750715749421178) · 帖子记录 · 2027-01-01

一项横向比较涵盖 Blender、GLSL、控制台界面和技术 SVG 绘图

**动手试试**　锁定视口和输出格式，分别评估版式与准确性

相关 Skill · [KPI Quad Strip](https://skillry.dev/zh/skills/bs-motion-clean-kpi-quad-strip?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_case_compare)

<a id="post-2138796831551504490"></a>

### 用大型合并请求测试

[@mark_s](https://x.com/mark_s/status/2138796831551504490) · 个人观点 · 2027-01-01

作者拿 Hermes 智能体的一次大型变更当作个人评测，并讨论了上下文限制

**动手试试**　要求画出一次变更的依赖图，再对照真实导入关系
