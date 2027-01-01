[English](./README.md) · [简体中文](./README.zh-CN.md) · **繁體中文**

# Awesome Grok 5 實作案例

**58 個帳號的 79 則貼文 · 程式碼、遊戲與動態影像**

![城市、沙雨和底片相機的原創圖解](./artwork/cover.svg)

街角能不能走進去，沙粒有沒有漏算，快門關上能不能擋住光線？從下方挑一則貼文，讀完後自己做個小實驗

## 從三個案例開始

[漫步曼哈頓](#post-2138740997534212226) · [把用量畫成沙雨](#post-2138758428969615707) · [拆開一台底片相機](#post-2138744683199185180)

[瀏覽 AI 影片](https://skillry.dev/zh-tw/ai-videos?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_hero_hub) · [探索影片 Skills](https://skillry.dev/zh-tw/skills/output/video?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_hero_skills)

> 收集於 2027 年 1 月 1 日。按貼文收錄，包含使用心得和直播轉述，同一專案可能有多則貼文。影片可能記錄了程式渲染或遊戲操作，單憑畫面無法認定使用了 Grok Imagine。Skillry 未獨立重現這些結果
>
> 署名為發文帳號，原始媒體權利歸各自權利人。插圖與練習由 Skillry 獨立編寫，均非原作截圖或作者提示詞

## 用 Skillry 動手試試

這些 Skill 由編輯為練習挑選，原作者的實際做法請看對應原文

| 案例 | Skill | 動手練習 |
|:--|:--|:--|
| [漫步曼哈頓](#post-2138740997534212226) | [Scroll Journey Website](https://skillry.dev/zh-tw/skills/bs-scroll-journey-website?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_picks_walk) | 用三張街景照片做一個捲動網頁，從捷運出口一路走到街角小店 |
| [把用量畫成沙雨](#post-2138758428969615707) | [One Dot Brand Story](https://skillry.dev/zh-tw/skills/bs-one-dot-brand-story?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_picks_dots) | 從一個點開始，逐步呈現使用者人數的成長，再讓點陣聚成標誌 |
| [瀏覽器賽車 Grand Detour](#post-2138746628949639177) | [Smash Title](https://skillry.dev/zh-tw/skills/bs-heading-smash-title?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_picks_race) | 替賽車解說做片頭，起跑前一拍切到黑底賽道名稱 |
| [腕表擒縱機構實驗](#post-2138762897509716000) | [Technical-Drawing Launch Promo](https://skillry.dev/zh-tw/skills/bs-hyperframes-technical-drawing-promo?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_picks_watch) | 用工程引線標出腕錶機芯裡的擒縱輪和擒縱叉 |
| [軌道上的跑車](#post-2138800478729457759) | [Starlit Deck](https://skillry.dev/zh-tw/skills/bs-starlit-deck?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_picks_orbit) | 用三頁星空主題投影片說明發射、運行軌跡和目前位置 |
| [八項視覺任務](#post-2138750715749421178) | [KPI Quad Strip](https://skillry.dev/zh-tw/skills/bs-motion-clean-kpi-quad-strip?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_picks_compare) | 記錄四項視覺任務的耗時，再用堆疊長條圖呈現各自占比 |

## 依主題瀏覽

[動態與聲音 · 27](#motion)　[遊戲 · 21](#games)　[3D 場景 · 10](#spaces)　[工程實驗 · 7](#science)　[開發工具 · 7](#tools)　[對照評測 · 7](#reviews)

[案例資料](./data/cases.json) · [參與維護](./CONTRIBUTING.md)

<a id="motion"></a>

## 動態與聲音

<a id="post-2138743424945881331"></a>

### 每個場景一套渲染器

[@poteto](https://x.com/poteto/status/2138743424945881331) · 貼文紀錄 · 2027-01-01

作者說這些瀏覽器動畫不用外部相依套件，每個場景各寫了一套引擎

**動手試試**　用 Canvas 畫一條軌道，逐步增加物體並記錄每影格耗時

<a id="post-2138737894349029794"></a>

### 遊戲與場景示範集

[@SpaceXSI](https://x.com/SpaceXSI/status/2138737894349029794) · 展示貼文 · 2027-01-01

這組示範把遊戲、3D環境和寫實光照場景剪在了一起

**動手試試**　挑三個鏡頭，分別標出即時輸入、相機控制與後期剪輯的依據

<a id="post-2138746765754933697"></a>

### 用程式碼畫靜態圖

[@mattyp](https://x.com/mattyp/status/2138746765754933697) · 貼文紀錄 · 2027-01-01

貼文展示一組據稱全靠程式碼畫出的靜態圖，記錄里沒有具體做法

**動手試試**　用五種圖形和固定隨機種子畫海報，匯出兩次檢查能否重現

<a id="post-2138742011629015239"></a>

### 尾焰渲染與照片對照

[@cb_doge](https://x.com/cb_doge/status/2138742011629015239) · 展示貼文 · 2027-01-01

展示文把助推器照片和據稱用 Python 渲染的尾焰放在一起，未標明製作者

**動手試試**　疊幾組半透明錐體，把外輪廓與自己的草圖對照

<a id="post-2138758428969615707"></a>

### 把用量畫成沙雨

[@rauchg](https://x.com/rauchg/status/2138758428969615707) · 貼文紀錄 · 2027-01-01

Rauch 說他把閘道的 token 分布畫成 WebGL 沙雨，顆粒分組落下，聲音也隨之變化

**動手試試**　把模擬資料分進八個槽，累計 100 次後暫停，逐槽核對有沒有丟粒

相關 Skill · [One Dot Brand Story](https://skillry.dev/zh-tw/skills/bs-one-dot-brand-story?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_case_dots)

<a id="post-2138804479114039735"></a>

### 重新編排電影感短片

[@AlexFinn](https://x.com/AlexFinn/status/2138804479114039735) · 貼文紀錄 · 2027-01-01

Alex Finn 說輸入了一段模擬短片，並更喜歡修改後的版本

**動手試試**　用自己的片段記錄每個鏡頭的時長，只調整一處運鏡節奏

<a id="post-2138741605595283665"></a>

### 從遊玩記錄到精彩片段

[@leerob](https://x.com/leerob/status/2138741605595283665) · 貼文紀錄 · 2027-01-01

作者說遊玩射擊遊戲後又要求剪出精華，並明確提到有外部音樂

**動手試試**　從自己的遊玩錄影標記五個事件，列一份前後留量的無聲鏡頭表

<a id="post-2138739444043903102"></a>

### 據稱用程式碼製作的片段

[@XFreeze](https://x.com/XFreeze/status/2138739444043903102) · 展示貼文 · 2027-01-01

發文者稱畫面由程式碼生成，沒有列出原作者

**動手試試**　先找源檔案、渲染影格和渲染器名稱，再判斷製作流程是否有依據

<a id="post-2138750781759324466"></a>

### 只附一句說明的程式碼示範

[@naoufal_elh](https://x.com/naoufal_elh/status/2138750781759324466) · 貼文紀錄 · 2027-01-01

作者給附帶的影片標注了純程式碼製作，留下的過程資訊很少

**動手試試**　為一個簡單移動圖形附上源碼、隨機種子和影格率，方便別人核查

<a id="post-2138774662322811178"></a>

### 直播中的網球鏡頭

[@konemuted](https://x.com/konemuted/status/2138774662322811178) · 直播轉述 · 2027-01-01

觀眾轉述了 xQc 直播里展示的一場電影感網球賽

**動手試試**　用一個球和兩個標記畫發球分鏡，各設一個全景和近景

<a id="post-2138791878904746461"></a>

### 從一句場景描述出發

[@XFreeze](https://x.com/XFreeze/status/2138791878904746461) · 貼文紀錄 · 2027-01-01

貼文說一段簡短描述得到約 30 秒的片段，未交代製作方法

**動手試試**　用一句話描述原創場景，拆出三個相機位置

<a id="post-2138479633058480383"></a>

### 自動模式下的騎車鵜鶘

[@akokoi1](https://x.com/akokoi1/status/2138479633058480383) · 模型存疑 · 2026-12-31

作者在 Grok Build 選擇了自動模式，只是從動畫表現推測模型發生了切換

**動手試試**　記下可見的模型標示，在一圈中的四個位置檢查腳與踏板是否接觸

<a id="post-2138798014701719643"></a>

### 網球物理拆解

[@konemuted](https://x.com/konemuted/status/2138798014701719643) · 直播轉述 · 2027-01-01

直播轉述提到為同一場網球賽追加了一段物理拆解

**動手試試**　跟蹤玩具球的路徑，標出反彈影格與方向變化

<a id="post-2138752676947235035"></a>

### 兩天的自訂動畫實驗

[@cmccoy999](https://x.com/cmccoy999/status/2138752676947235035) · 貼文紀錄 · 2027-01-01

作者說花了兩天測試遊戲專案中的自訂動畫

**動手試試**　固定一次跳躍的起止位置，比較線性移動與緩動

<a id="post-2138803676957536571"></a>

### 刻意誇張的短片

[@MatthewBerman](https://x.com/MatthewBerman/status/2138803676957536571) · 貼文紀錄 · 2027-01-01

Matthew Berman 分享了一個刻意追求浮誇效果的短片實驗

**動手試試**　列出讓畫面顯得擁擠的剪接點、慣用元素和轉場

<a id="post-2138463606815727797"></a>

### SVG 自行車測試

[@leo114119](https://x.com/leo114119/status/2138463606815727797) · 模型存疑 · 2026-12-31

作者在 Grok 4.7 會話裡測試鵜鶘騎車，懷疑後台換了模型

**動手試試**　匯出 SVG 檢查車輪變換，另行記錄界面顯示的模型版本

<a id="post-2138752754508304634"></a>

### 一次合併一粒沙

[@hp_arora](https://x.com/hp_arora/status/2138752754508304634) · 貼文紀錄 · 2027-01-01

貼文引用了合併請求可視化，並提到動效同時帶有聲音

**動手試試**　重放一份模擬合併記錄，確認重復事件 ID 不會多出一粒沙

<a id="post-2138747616242590067"></a>

### 另一次誇張短片實驗

[@Joestar_sann](https://x.com/Joestar_sann/status/2138747616242590067) · 貼文紀錄 · 2027-01-01

另一位作者分享了自己嘗試製作浮誇 AI 短片的體驗

**動手試試**　數一數兩版剪輯在十秒裡分別切換了幾次視覺焦點

<a id="post-2138760862831665155"></a>

### 人聲歌曲實驗

[@GrokInsider](https://x.com/GrokInsider/status/2138760862831665155) · 貼文紀錄 · 2027-01-01

貼文稱一次嘗試得到了一首 Vocaloid 情歌，沒有記錄音頻製作流程

**動手試試**　用自己的專案分別標明文字、人聲合成和編曲的來源

<a id="post-2138781648254628190"></a>

### Blender 助推器捕獲鏡頭

[@leploutos](https://x.com/leploutos/status/2138781648254628190) · 貼文紀錄 · 2027-01-01

作者說用 Python 在 Blender 裡搭起場景，多輪渲染檢查，沒有匯入外部模型

**動手試試**　用兩根活動臂和圓柱體做白模，檢查接觸前後的三影格

<a id="post-2138593867134095460"></a>

### 爭搶畫筆的動畫

[@EthanAI_Lab](https://x.com/EthanAI_Lab/status/2138593867134095460) · 貼文紀錄 · 2026-12-31

作者描述了一段人和鵜鶘搶畫筆的程式碼動畫

**動手試試**　畫兩條伸手軌跡，讓終點在同一影格相遇

<a id="post-2138761193645117775"></a>

### 戰馬與活動護甲

[@helm20348](https://x.com/helm20348/status/2138761193645117775) · 貼文紀錄 · 2027-01-01

回覆把馬匹、護甲及動畫都歸為模型產出

**動手試試**　把一塊護板掛到活動關節上，檢查兩個極限位置的穿插

<a id="post-2138807670035636271"></a>

### 自寫引擎與剪輯

[@BananaXooee](https://x.com/BananaXooee/status/2138807670035636271) · 貼文紀錄 · 2027-01-01

作者稱渲染引擎和片段編排都由同一助手完成

**動手試試**　列出每個鏡頭的起止影格，匯出時逐段檢查有沒有斷影格

<a id="post-2138774546580947356"></a>

### 全程式碼影片的製作聲明

[@siennasianchen](https://x.com/siennasianchen/status/2138774546580947356) · 貼文紀錄 · 2027-01-01

發文者稱整段影片都由程式碼製作，現有記錄中沒有實現細節

**動手試試**　重復渲染同一段十影格測試，對比畫面順序和時間戳

<a id="post-2138801433667571771"></a>

### 一集短動畫

[@deepak_twt_](https://x.com/deepak_twt_/status/2138801433667571771) · 直播轉述 · 2027-01-01

觀眾轉述直播中出現了約兩分鐘的動畫和後續集數

**動手試試**　在自己的短分鏡里追蹤同一道具的位置和顏色

<a id="post-2138805871497056461"></a>

### 撲克題材動畫

[@deepak_twt_](https://x.com/deepak_twt_/status/2138805871497056461) · 直播轉述 · 2027-01-01

同一觀眾還提到撲克題材動畫，可能與前一條屬於同一系列

**動手試試**　畫座位圖，核對切鏡前後每個人的視線方向

<a id="post-2138771147223421148"></a>

### 從平面圖到二維骨架

[@0xShuuu](https://x.com/0xShuuu/status/2138771147223421148) · 貼文紀錄 · 2027-01-01

作者介紹了本機 Spine2D 流程，先分出眼睛、頭髮和臉部圖層，再綁定骨骼

**動手試試**　用自己的畫稿微微轉動頭部，檢查圖層交界處有沒有空洞

<a id="games"></a>

## 遊戲

<a id="post-2138757094245318975"></a>

### 從錄影到角色骨架

[@yunta_tsai](https://x.com/yunta_tsai/status/2138757094245318975) · 貼文紀錄 · 2027-01-01

作者說從遊戲錄影入手，先寫工具處理角色關節和面部形變

**動手試試**　自己錄一段步行動作，在六影格畫面里標出髖、膝和腳踝

<a id="post-2138781802521039251"></a>

### 在舊金山街頭賽車

[@EthanReidMorro](https://x.com/EthanReidMorro/status/2138781802521039251) · 貼文紀錄 · 2027-01-01

作者稱自己設定初始條件後，代理團隊搭起了一座可賽車的城市

**動手試試**　畫一段上坡、坡頂和彎道，檢查跟車鏡頭會不會擋住出口

<a id="post-2138746628949639177"></a>

### 瀏覽器賽車 Grand Detour

[@nettofarah](https://x.com/nettofarah/status/2138746628949639177) · 貼文紀錄 · 2027-01-01

作者說這款街機賽車反復試跑過，方向手感、畫面和聲音都經過調整

**動手試試**　保存一組轉向輸入，用三檔抓地力回放同一個彎道

相關 Skill · [Smash Title](https://skillry.dev/zh-tw/skills/bs-heading-smash-title?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_case_race)

<a id="post-2138738992590041482"></a>

### 逐輪打磨遊戲環境

[@parkersmith](https://x.com/parkersmith/status/2138738992590041482) · 貼文紀錄 · 2027-01-01

開發者分享了遊戲環境在多輪迭代中的變化

**動手試試**　固定機位，分三輪只改地形、燈光和道具

<a id="post-2138748042807497119"></a>

### 可玩的航天模擬

[@agrimsingh](https://x.com/agrimsingh/status/2138748042807497119) · 貼文紀錄 · 2027-01-01

貼文介紹一款由多個代理協作編寫的航天遊戲

**動手試試**　用簡化軌道實現暫停和回放，檢查同一輸入的軌跡是否一致

<a id="post-2138501505481421224"></a>

### 釣魚模擬對照

[@akokoi1](https://x.com/akokoi1/status/2138501505481421224) · 貼文紀錄 · 2026-12-31

作者用釣魚模擬比較幾款助手，記錄了不同的耗時和體驗

**動手試試**　先分開評估拋竿距離、咬鈎時機和魚線張力，再比較耗時

<a id="post-2138746436816666768"></a>

### 用 Godot 做卡牌遊戲 Ultora

[@fatih](https://x.com/fatih/status/2138746436816666768) · 貼文紀錄 · 2027-01-01

作者說自己前後發了約 90 條消息，從玩法一直調整到卡面、預告片和字型

**動手試試**　用三張原創卡牌跑完一個回合，記下每一次必要調整

<a id="post-2138748429023252884"></a>

### 海岸賽道的天氣變化

[@XFreeze](https://x.com/XFreeze/status/2138748429023252884) · 展示貼文 · 2027-01-01

展示文介紹了帶天氣和晝夜變化的海岸賽車示範，未列出製作者

**動手試試**　分別在正午和黃昏畫同一個彎，比較雨中路緣的辨識度

<a id="post-2138756283415097752"></a>

### 從一座島擴展成角色扮演遊戲

[@nettofarah](https://x.com/nettofarah/status/2138756283415097752) · 貼文紀錄 · 2027-01-01

作者說 The Lyre of Thaleia 從一座島擴展出了潛行、近戰和海戰

**動手試試**　給碼頭和山頂設計兩條路線，驗證兩條路都能完成同一目標

<a id="post-2138813852632690818"></a>

### 重訪童年動作遊戲

[@AlexFinn](https://x.com/AlexFinn/status/2138813852632690818) · 貼文紀錄 · 2027-01-01

Alex Finn 分享了一次嘗試重做童年動作遊戲的體驗，沒有受控對照

**動手試試**　自設一個閃避動作，記錄按鍵到第一影格動作的延遲

<a id="post-2138806131896229926"></a>

### 煙火互動沙盒

[@konemuted](https://x.com/konemuted/status/2138806131896229926) · 直播轉述 · 2027-01-01

轉述提到向 poteto 展示的煙火破壞遊戲，引擎資訊來自另一層轉述

**動手試試**　用抽象粒子比較定時觸發和點擊觸發的擴散範圍

<a id="post-2138740271773094078"></a>

### 把手遊廣告玩法做成可玩原型

[@anishathalye](https://x.com/anishathalye/status/2138740271773094078) · 貼文紀錄 · 2027-01-01

開發者說從手遊廣告裡的玩法出發，做了帶自寫 Metal 渲染器的原生 iPhone 遊戲

**動手試試**　設計一個二選一岔路，檢查畫面承諾的獎勵與實際得分是否一致

<a id="post-2138773192894530019"></a>

### Three.js 滑板場

[@agrimsingh](https://x.com/agrimsingh/status/2138773192894530019) · 貼文紀錄 · 2027-01-01

作者展示了一款由多個代理協作開發的滑板遊戲

**動手試試**　搭一個坡道，記錄滑板過渡到平地時的接觸點

<a id="post-2138743262886396014"></a>

### 單檔案恐龍遊戲

[@bebuu_ai](https://x.com/bebuu_ai/status/2138743262886396014) · 貼文紀錄 · 2027-01-01

開發者稱這款 Three.js 恐龍恐怖遊戲把預告片與聲音都打包進一個 HTML 檔案

**動手試試**　做一個小型離線場景，分別統計幾何、貼圖和腳本的體積

<a id="post-2138811636408529049"></a>

### 帶可破壞物件的動作關卡

[@DannyLimanseta](https://x.com/DannyLimanseta/status/2138811636408529049) · 貼文紀錄 · 2027-01-01

作者介紹了一個 Three.js 動作關卡，包含墜落的吊燈和可破碎的玻璃

**動手試試**　只測試一個下落的道具，重開關卡後檢查它是否復位

<a id="post-2138780582855467465"></a>

### 城市巨獸示範片段

[@vishalsingh2972](https://x.com/vishalsingh2972/status/2138780582855467465) · 展示貼文 · 2027-01-01

展示文放出紐約場景的遊戲片段，現有記錄無法確認是否有可玩版本

**動手試試**　看示範時把運鏡和可觀察到的玩家輸入分別標注

<a id="post-2138753684049662173"></a>

### 聚會遊戲和預告片

[@fewshott](https://x.com/fewshott/status/2138753684049662173) · 貼文紀錄 · 2027-01-01

作者說為朋友做了一款聚會遊戲，專案還包含帶旁白的預告片

**動手試試**　用三個鏡頭說明一條原創規則，再請新玩家試一輪

<a id="post-2138573624848355564"></a>

### 沒有模型標示的坦克對戰

[@GuchuanChen](https://x.com/GuchuanChen/status/2138573624848355564) · 模型存疑 · 2026-12-31

貼文提到短時獲得權限並測試坦克對戰，沒有明確寫出所用模型

**動手試試**　保存模型選擇界面和回放種子，再記錄一場模擬對局的結果

<a id="post-2138810850987389094"></a>

### 直播中的 Chomp Kart

[@konemuted](https://x.com/konemuted/status/2138810850987389094) · 直播轉述 · 2027-01-01

觀眾轉述 xQc 展示了一款通過收集小物體不斷成長的遊戲

**動手試試**　畫出圓形玩家的轉彎半徑隨尺寸變化的曲線

<a id="post-2138816600707129409"></a>

### 從戰略地圖切到駕駛艙

[@mandarjog](https://x.com/mandarjog/status/2138816600707129409) · 貼文紀錄 · 2027-01-01

貼文介紹了一款沙漠策略原型，既能採集資源也能駕駛飛行器

**動手試試**　切換地圖視角和載具視角，核對坐標能否保持一致

<a id="post-2138816470952112132"></a>

### 把掌機世界搬進3D空間

[@rdoar4](https://x.com/rdoar4/status/2138816470952112132) · 貼文紀錄 · 2027-01-01

發文者說花一天時間把童年掌機遊戲做成了3D專案

**動手試試**　自畫一張小型格子地圖，擠出立體地形後檢查路徑連通性

<a id="spaces"></a>

## 3D 場景

<a id="post-2138740997534212226"></a>

### 漫步曼哈頓

[@JasonBud](https://x.com/JasonBud/status/2138740997534212226) · 貼文紀錄 · 2027-01-01

JasonBud 稱這座可漫遊的城市有地鐵入口和室內空間，連腳手架也參照了施工許可

**動手試試**　先給一個路口的四棟樓分配地址，測試從人行道進門時會不會穿牆

相關 Skill · [Scroll Journey Website](https://skillry.dev/zh-tw/skills/bs-scroll-journey-website?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_case_walk)

<a id="post-2138740206299681126"></a>

### 從舊照片找回一座島

[@fredrikalindh](https://x.com/fredrikalindh/status/2138740206299681126) · 貼文紀錄 · 2027-01-01

作者說借助 14 張檔案照片重建了曾祖父生活過的島嶼與房屋

**動手試試**　在兩張獲授權的照片上標出共同地標，把靠推測補出的部分單獨著色

<a id="post-2138761560747331621"></a>

### 在已有引擎裡搭場景

[@Gsimone](https://x.com/Gsimone/status/2138761560747331621) · 貼文紀錄 · 2027-01-01

開發者說要在 Overdrive 里按既有引擎規範和美術方向製作場景物體

**動手試試**　給一個道具限定三角面數和材質色板，放進目標引擎檢查

<a id="post-2138771864453296311"></a>

### 從走拍影片搭出辦公室

[@fredrikalindh](https://x.com/fredrikalindh/status/2138771864453296311) · 貼文紀錄 · 2027-01-01

作者說根據一段影片重建辦公室，模型和紋理都用程式碼生成

**動手試試**　拍一間自己可使用的空房，量一面牆，留一影格專門檢驗還原效果

<a id="post-2138800478729457759"></a>

### 軌道上的跑車

[@nima_owji](https://x.com/nima_owji/status/2138800478729457759) · 貼文紀錄 · 2027-01-01

貼文介紹了帶小遊戲的3D Starman 軌道追蹤器

**動手試試**　畫出三個帶時間戳的樣本位置，標出插值路段

相關 Skill · [Starlit Deck](https://skillry.dev/zh-tw/skills/bs-starlit-deck?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_case_orbit)

<a id="post-2138756600773189946"></a>

### 回覆裡的龍模型

[@poteto](https://x.com/poteto/status/2138756600773189946) · 貼文紀錄 · 2027-01-01

簡短回覆展示了一條據稱由 Grok 5 製作的龍，過程細節有限

**動手試試**　為原創生物畫三視圖，縮小到圖示尺寸檢查輪廓

<a id="post-2138771866114203885"></a>

### 用3D模型規劃公寓

[@fredrikalindh](https://x.com/fredrikalindh/status/2138771866114203885) · 個人觀點 · 2027-01-01

辦公室專案的延伸討論提出把同一思路用於公寓版面

**動手試試**　量出門寬，比較兩套版面在開門後的通行空間

<a id="post-2138798111850156096"></a>

### 修復舊專案的3D模型

[@pwnies](https://x.com/pwnies/status/2138798111850156096) · 貼文紀錄 · 2027-01-01

開發者說用另一套流程快速修正了舊遊戲專案裡的3D模型

**動手試試**　修復一張網格前後，對比法線、尺寸和缺面

<a id="post-2138773022118969383"></a>

### 沙蟲模型

[@fredrikalindh](https://x.com/fredrikalindh/status/2138773022118969383) · 貼文紀錄 · 2027-01-01

回覆僅把沙蟲的製作歸給助手，其餘場景不在聲明範圍內

**動手試試**　在場景清單中分開標注生成物件和手工物件

<a id="post-2138793330519560228"></a>

### 單張圖片搭出場景

[@tejashaveridev](https://x.com/tejashaveridev/status/2138793330519560228) · 貼文紀錄 · 2027-01-01

作者描述了把一張生成圖作為美術參考，再重建3D場景的流程

**動手試試**　對齊地平線與兩個消失點，再移動鏡頭檢查原圖看不到的區域

<a id="science"></a>

## 工程實驗

<a id="post-2138762897509716000"></a>

### 腕表擒縱機構實驗

[@JonasBadalic](https://x.com/JonasBadalic/status/2138762897509716000) · 貼文紀錄 · 2027-01-01

作者說先為同軸擒縱機構做基準模擬，再對照多種方案，最後做了放大模型

**動手試試**　畫出一次走時的關鍵位置，逐步標注齒輪與撥桿的接觸點

相關 Skill · [Technical-Drawing Launch Promo](https://skillry.dev/zh-tw/skills/bs-hyperframes-technical-drawing-promo?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_case_watch)

<a id="post-2138744683199185180"></a>

### 拆開一台底片相機

[@EmilioSchwaiger](https://x.com/EmilioSchwaiger/status/2138744683199185180) · 展示貼文 · 2027-01-01

轉發的示範展示了據稱由 67 個零件組成的旁軸相機，從鏡頭一路追蹤光線到底片

**動手試試**　把鏡頭、快門和底片畫在同一軸上，檢查關上快門後哪些光線會被擋住

<a id="post-2138809885504774353"></a>

### 從晶片推近到矽原子

[@sonuv_dev](https://x.com/sonuv_dev/status/2138809885504774353) · 展示貼文 · 2027-01-01

展示文介紹了一段從整顆 GPU 一路推進到原子尺度的可視化

**動手試試**　給三張逐級放大的示意圖加比例尺，逐次核對單位

<a id="post-2138748895568269358"></a>

### 四足機器人模擬

[@BrandonBark](https://x.com/BrandonBark/status/2138748895568269358) · 貼文紀錄 · 2027-01-01

貼文展示了用建模與模擬流程搭建的四足機器人

**動手試試**　畫出慢走時四隻腳的接地時段，逐影格統計落地數量

<a id="post-2138809114188804338"></a>

### 帶即時物理的房屋

[@mattyapro](https://x.com/mattyapro/status/2138809114188804338) · 直播轉述 · 2027-01-01

直播轉述提到一棟帶即時物理的房屋，過程中有人在線協助

**動手試試**　堆幾塊積木，輕推後記下每塊重新靜止的時間

<a id="post-2138795761139855543"></a>

### 拼回雜誌跨頁

[@TeslaSpaceXSI](https://x.com/TeslaSpaceXSI/status/2138795761139855543) · 展示貼文 · 2027-01-01

貼文介紹了一種按邊緣匹配打亂紙條、還原舊雜誌跨頁的做法

**動手試試**　把自己的插畫切成十二條打亂，按相鄰關係正確的數量評分

<a id="post-2138744056725295451"></a>

### 晶片實驗的對照組

[@SharmaBits](https://x.com/SharmaBits/status/2138744056725295451) · 貼文紀錄 · 2027-01-01

工程師說為一項持續多天的實驗另設了一組獨立對照

**動手試試**　列出固定變量，給每組對照標明基準

<a id="tools"></a>

## 開發工具

<a id="post-2138741377047372157"></a>

### 換掉日常程式設計助手

[@poteto](https://x.com/poteto/status/2138741377047372157) · 個人觀點 · 2027-01-01

poteto 說她在自己的專案里試過之後，把日常開發和多代理任務都換到了 Grok

**動手試試**　拿同一個小工單做對照，記錄各自需要幾次人工糾正

<a id="post-2138489386841108546"></a>

### 重新檢查程式碼庫

[@jon](https://x.com/jon/status/2138489386841108546) · 貼文紀錄 · 2026-12-31

Jon 說在其他助手參與開發數周後，這次復查又發現了重復邏輯和衝突

**動手試試**　只讀列出疑似重復的函式、呼叫點和合併前要跑的測試

<a id="post-2138779654622240770"></a>

### iOS 家庭自動化接入

[@leerob](https://x.com/leerob/status/2138779654622240770) · 貼文紀錄 · 2027-01-01

開發者記錄了接入家庭監控裝置時兩款助手給出的不同回應

**動手試試**　用公開介面文件模擬裝置，測試離線和重新連接時的界面

<a id="post-2138805698943230454"></a>

### 帶命令列的 Rust 建模器

[@mweinbach](https://x.com/mweinbach/status/2138805698943230454) · 貼文紀錄 · 2027-01-01

這個3D建模應用把命令列、MCP 介面和問題回饋放進同一套流程

**動手試試**　分別用界面和命令列創建立方體，對比匯出的幾何資料

<a id="post-2138752669044912411"></a>

### 跨專案開發衝刺

[@nettofarah](https://x.com/nettofarah/status/2138752669044912411) · 個人觀點 · 2027-01-01

作者說幾天內做了多款遊戲、提交了程式碼並處理了團隊積壓問題

**動手試試**　在一次短迭代裡分開記錄提交、審核和合併的變更

<a id="post-2138755227503186037"></a>

### 清點代理工作區

[@LuxVeritasAeter](https://x.com/LuxVeritasAeter/status/2138755227503186037) · 貼文紀錄 · 2027-01-01

作者在換模型時先檢查舊助手、記憶和技能是否仍然有用

**動手試試**　只讀列出最近使用時間和依賴，把不確定的條目標為待審

<a id="post-2138811278646775897"></a>

### 復查待執行的實驗

[@SharmaBits](https://x.com/SharmaBits/status/2138811278646775897) · 貼文紀錄 · 2027-01-01

工程師說在執行前請另一款助手交叉檢查了三組待執行實驗

**動手試試**　用模擬計劃檢查缺失輸入與輸出路徑衝突，保持執行關閉

<a id="reviews"></a>

## 對照評測

<a id="post-2138745027358831032"></a>

### 前端開發者的試用筆記

[@rauchg](https://x.com/rauchg/status/2138745027358831032) · 個人觀點 · 2027-01-01

Rauch 在早期試用中尤其看重視覺判斷、WebGPU、動畫和資料分析

**動手試試**　用同一份資料和標籤做靜態圖與互動圖，對照可讀性

<a id="post-2138748614071693506"></a>

### 推理設定與測試涵蓋

[@davis7](https://x.com/davis7/status/2138748614071693506) · 個人觀點 · 2027-01-01

Davis 說在自己的試用裡，提高推理檔位後助手做了更多驗證

**動手試試**　給定同一份補丁，記錄每次能發現哪些預埋的測試失敗

<a id="post-2138764319924060214"></a>

### 兩種不同的回應

[@petergyang](https://x.com/petergyang/status/2138764319924060214) · 個人觀點 · 2027-01-01

Peter Yang 把兩款助手的回覆放在一起，稱其中一款拒絕了任務

**動手試試**　選一個普通任務，把追問、拒絕和完成分別記下來

<a id="post-2138772126899577036"></a>

### 跨任務盲測

[@mikepat711](https://x.com/mikepat711/status/2138772126899577036) · 貼文紀錄 · 2027-01-01

貼文比較四款助手的寫作、遊戲開發和 SVG 齒輪組等小任務

**動手試試**　隱去模型名，先評齒輪轉向和齒位對齊，再讀解釋

<a id="post-2138797753681809422"></a>

### 細節與等待時間

[@davis7](https://x.com/davis7/status/2138797753681809422) · 個人觀點 · 2027-01-01

Davis 比較了單線程和多代理流程在3D細節與耗時上的差別

**動手試試**　限定時長，統計兩個場景里擺放正確的指定物件數量

<a id="post-2138750715749421178"></a>

### 八項視覺任務

[@leploutos](https://x.com/leploutos/status/2138750715749421178) · 貼文紀錄 · 2027-01-01

一項橫向比較涵蓋 Blender、GLSL、控制台界面和技術 SVG 繪圖

**動手試試**　鎖定視窗和輸出格式，分別評估版式與準確性

相關 Skill · [KPI Quad Strip](https://skillry.dev/zh-tw/skills/bs-motion-clean-kpi-quad-strip?utm_source=github&utm_medium=readme&utm_campaign=awesome_grok5&utm_content=zh_tw_case_compare)

<a id="post-2138796831551504490"></a>

### 用大型合併請求測試

[@mark_s](https://x.com/mark_s/status/2138796831551504490) · 個人觀點 · 2027-01-01

作者拿 Hermes 代理的一次大型變更當作個人評測，並討論了上下文限制

**動手試試**　要求畫出一次變更的依賴圖，再對照真實匯入關係
