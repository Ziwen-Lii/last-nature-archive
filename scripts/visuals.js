function frame(asset, label, cls = "", pos = "50% 50%") {
  return `<figure class="frame ${cls}" data-label="${label}" style="--pos:${pos}">
    <img src="${visualAssets[asset]}" alt="" loading="lazy">
  </figure>`;
}

function miniFrame(asset, label, cls = "", pos = "50% 50%") {
  return `<figure class="mini-frame ${cls}" data-label="${label}" style="--pos:${pos}">
    <img src="${visualAssets[asset]}" alt="" loading="lazy">
  </figure>`;
}

function scene(kind, inner) {
  return `<div class="scene ${kind}">${inner}</div>`;
}

function sceneNote(title, text, cls = "") {
  return `<div class="scene-note ${cls}"><b>${title}</b>${text}</div>`;
}

function waveBars(type = "quiet") {
  const heights = type === "audio"
    ? [34, 72, 116, 52, 92, 44, 120, 78, 40, 96, 66, 108, 50, 86, 36]
    : [26, 48, 70, 36, 88, 52, 104, 42, 76, 58, 90, 32, 64, 44, 82];
  return heights.map(h => `<i style="--h:${h}px"></i>`).join("");
}

function dossier(title, rows) {
  const terms = rows.map(([dt, dd]) => `<dt>${dt}</dt><dd>${dd}</dd>`).join("");
  return `<div class="panel"><div class="archive-label">FIELD RECORD</div><h3>${title}</h3><dl>${terms}</dl></div>`;
}

function dataSource(text) {
  return `<div class="data-source">${text}</div>`;
}

function barRow(label, value, width, note = "") {
  return `<div class="bar-row" style="--w:${width}%">
    <span>${label}</span>
    <i><b></b></i>
    <strong>${value}</strong>
    ${note ? `<em>${note}</em>` : ""}
  </div>`;
}

function systemCard(kicker, title, text, metric) {
  return `<article class="system-card">
    <span>${kicker}</span>
    <h3>${title}</h3>
    <p>${text}</p>
    <strong>${metric}</strong>
  </article>`;
}

function visualMarkup(type) {
  switch (type) {
    case "cover":
      return scene("scene-cover", `
        ${frame("cropCover", "living specimen", "frame-main", "55% 50%")}
        ${miniFrame("iconLeaf", "leaf index")}
        <div class="scene-title">未来自然档案馆<br>第一件藏品</div>
      `);
    case "entrance":
      return scene("scene-entrance", `
        ${frame("cropCover", "entrance hall", "frame-main", "43% 50%")}
        ${miniFrame("iconLeaf", "collection no. 001")}
        ${sceneNote("collection logic", "普通自然被重新编号、保存、陈列。")}
      `);
    case "fragments":
      return scene("scene-triptych", `
        <div class="small-grid">
          ${miniFrame("windMoment", "wind archive")}
          ${miniFrame("riverMoment", "river archive")}
          ${miniFrame("sunsetMoment", "sunset archive")}
        </div>
        ${sceneNote("question", "当真实自然只剩影像，观看还是否等于拥有？")}
      `);
    case "mantra":
      return scene("scene-icon-statement", `
        <div class="small-grid">
          ${miniFrame("iconLeaf", "see")}
          ${miniFrame("iconWaterdrop", "feel")}
          ${miniFrame("iconTree", "protect")}
          ${miniFrame("iconMagnify", "remember")}
        </div>
        <div class="scene-title">看见美，不是装饰，是意识。</div>
      `);
    case "thesis":
      return scene("scene-thesis", `
        <div class="thesis-board">
          <div class="thesis-line"><span>01</span><b>影像可以保存外观</b></div>
          <div class="thesis-line"><span>02</span><b>数据可以证明变化</b></div>
          <div class="thesis-line emphasis"><span>03</span><b>审美必须把人带回真实现场</b></div>
        </div>
        ${miniFrame("iconMagnify", "watching as evidence", "thesis-icon")}
        ${sceneNote("central claim", "自然不是素材库，而是生命能够持续存在的条件。")}
      `);
    case "chapterNotebook":
      return scene("scene-chapter", `
        ${frame("cropLeafChapter", "chapter one / field memory", "frame-main")}
      `);
    case "leaf":
      return scene("scene-leaf", `
        ${frame("leafSeasons", "spring / summer / autumn / winter", "frame-main")}
        ${miniFrame("iconLeaf", "single leaf")}
        <div class="panel">叶子的美不是一帧静物，而是从发芽、舒展、变黄到归土的完整循环。</div>
      `);
    case "wind":
      return scene("scene-wide", `
        ${frame("windMoment", "invisible movement", "frame-main", "50% 50%")}
        ${miniFrame("iconWind", "wind symbol")}
        <div class="rule-line" style="left:9%;right:12%;bottom:10%"></div>
      `);
    case "river":
      return scene("scene-river", `
        ${frame("cropRiver", "living system", "frame-main", "50% 50%")}
        ${miniFrame("iconMap", "map memory")}
        ${sceneNote("system", "河流不是一条线，而是土地、植物、城市与生命的连接。")}
      `);
    case "sunset":
      return scene("scene-wide", `
        ${frame("cropSunset", "time / light", "frame-main", "50% 50%")}
        ${miniFrame("iconSunset", "sunset index")}
      `);
    case "crack":
      return scene("scene-loss", `
        ${frame("cropLossCity", "urban pressure", "frame-main", "50% 50%")}
      `);
    case "urban-trend":
      return scene("scene-data scene-urban-trend", `
        <div class="chart-panel">
          <div class="chart-title"><span>URBAN POPULATION SHARE</span><b>城市化改变人与自然相遇的概率</b></div>
          <div class="bar-chart">
            ${barRow("1950", "约 30%", 30, "世界约三分之一")}
            ${barRow("2018", "55%", 55, "超过一半")}
            ${barRow("2050", "68%", 68, "UN 预测")}
          </div>
          ${dataSource("Source: UN DESA, World Urbanization Prospects 2018")}
        </div>
      `);
    case "living-index":
      return scene("scene-data scene-living-index", `
        <div class="index-hero">
          <span>1970-2020</span>
          <strong>-73%</strong>
          <p>受监测野生动物种群平均规模下降</p>
        </div>
        <svg class="decline-curve" viewBox="0 0 620 260" aria-hidden="true">
          <path class="axis" d="M42 212H586M42 34V212" />
          <path class="curve-shadow" d="M42 46C128 80 182 88 246 110C322 137 388 154 452 178C510 199 548 205 586 212" />
          <path class="curve" d="M42 46C128 80 182 88 246 110C322 137 388 154 452 178C510 199 548 205 586 212" />
          <text x="42" y="238">1970</text>
          <text x="542" y="238">2020</text>
          <text x="52" y="34">100</text>
          <text x="546" y="202">27</text>
        </svg>
        ${dataSource("Source: WWF / ZSL, Living Planet Report 2024")}
      `);
    case "extinction-risk":
      return scene("scene-data scene-extinction-risk", `
        <div class="risk-stamp">
          <span>IPBES GLOBAL ASSESSMENT</span>
          <strong>~1,000,000</strong>
          <p>种动植物面临灭绝风险</p>
        </div>
        <div class="driver-list">
          <i>土地 / 海洋利用变化</i>
          <i>过度利用</i>
          <i>气候变化</i>
          <i>污染</i>
          <i>外来入侵物种</i>
        </div>
        ${dataSource("Source: IPBES Global Assessment, 2019")}
      `);
    case "city":
      return scene("scene-compare", `
        ${frame("cropLossCity", "city pressure", "frame-a", "48% 50%")}
        ${frame("iconCity", "remaining tree", "frame-b", "50% 50%")}
        ${sceneNote("distance", "速度越快，观看越少；城市不该让自然只剩橱窗。")}
      `);
    case "screen":
      return scene("scene-wide", `
        ${frame("cropScreen", "screen replaces sky", "frame-main", "50% 50%")}
        ${sceneNote("replacement", "屏幕里的天空越来越清晰，真实的抬头越来越少。", "left")}
      `);
    case "resource":
      return scene("scene-resource", `
        <div class="resource-matrix small-grid">
          ${miniFrame("iconTree", "forest")}
          ${miniFrame("iconWaterdrop", "water")}
          ${miniFrame("iconMap", "land")}
          ${miniFrame("iconBird", "animal")}
        </div>
        <div class="resource-thesis">从生命共同体<br>变成使用清单</div>
        <div class="resource-ledger">
          <span>wood</span><span>water</span><span>area</span><span>data</span>
        </div>
      `);
    case "sound":
      return scene("scene-sound", `
        ${frame("lossSound", "sound becomes archive", "frame-main", "50% 50%")}
        <div class="wave-bars">${waveBars()}</div>
      `);
    case "cabinet":
      return scene("scene-chapter", `
        ${frame("cropCabinet", "chapter three / archive cabinet", "frame-main", "50% 50%")}
      `);
    case "archive-systems":
      return scene("scene-archive-systems", `
        <div class="systems-line"></div>
        <div class="systems-seal">OPEN<br>RECORD</div>
        <div class="systems-grid">
          ${systemCard("GBIF", "物种出现记录", "开放的全球生物多样性数据基础设施。", "3B+ records")}
          ${systemCard("Macaulay", "野生动物媒体", "从 1929 年开始保存照片、声音与视频。", "1,400+ papers")}
          ${systemCard("NPS", "自然声景", "把公园声景视为需要保护的资源。", "soundscape")}
        </div>
        ${dataSource("Sources: GBIF, Cornell Macaulay Library, U.S. National Park Service")}
      `);
    case "fly-splat":
      return scene("scene-butterfly-splat scene-fly-splat", `
        <div class="splat-specimen" data-splat-specimen data-splat-url="./assets/splats/fly.spz" data-splat-scale="5.00" data-splat-label="FLY">
          <div class="splat-canvas" aria-label="可拖拽旋转查看的飞虫 3D 标本"></div>
          <div class="splat-loader"><span>LOADING 3D SPECIMEN</span><i></i></div>
          <div class="splat-frame-label"><span>ARCHIVE 001</span><b>FLY</b></div>
          <div class="splat-hint">拖拽旋转查看</div>
        </div>
        <div class="butterfly-record">
          <span>3D GAUSSIAN SPLAT</span>
          <b>digital specimen</b>
          <p>当微小生命被放大成可旋转的档案，忽略本身也变成了被观看的对象。</p>
        </div>
      `);
    case "butterfly-splat":
      return scene("scene-butterfly-splat", `
        <div class="splat-specimen" data-splat-specimen data-splat-url="./assets/splats/butterfly.spz" data-splat-scale="1.18" data-splat-label="BUTTERFLY">
          <div class="splat-canvas" aria-label="可拖拽旋转查看的蝴蝶 3D 标本"></div>
          <div class="splat-loader"><span>LOADING 3D SPECIMEN</span><i></i></div>
          <div class="splat-frame-label"><span>ARCHIVE 002</span><b>BUTTERFLY</b></div>
          <div class="splat-hint">拖拽旋转查看</div>
        </div>
        <div class="butterfly-record">
          <span>3D GAUSSIAN SPLAT</span>
          <b>digital specimen</b>
          <p>当生命被保存成可旋转的数据，观看变得更近，也更像一次告别。</p>
        </div>
      `);
    case "water":
      return scene("scene-wide", `
        ${frame("cropWaterDossier", "archive 003 / water sample", "frame-main", "50% 50%")}
        ${miniFrame("iconWaterdrop", "water index")}
        ${sceneNote("field record", "它不是风景线，而是生命线。曾连接山川、土地、城市与生命。")}
      `);
    case "ai":
      return scene("scene-wide", `
        ${frame("cropAi", "simulated forest", "frame-main", "50% 50%")}
        ${miniFrame("iconAiTree", "model")}
        ${sceneNote("limit", "影像会发光，数据会计算，但真正的森林会呼吸。")}
      `);
    case "ecology-boundary":
      return scene("scene-ecology-boundary", `
        <div class="network-map">
          <div class="network-center">森林</div>
          <span class="node n1">土壤</span>
          <span class="node n2">真菌</span>
          <span class="node n3">昆虫</span>
          <span class="node n4">鸟类</span>
          <span class="node n5">水循环</span>
          <span class="node n6">时间</span>
          <svg viewBox="0 0 640 480" aria-hidden="true">
            <path d="M320 238L150 108M320 238L492 120M320 238L116 286M320 238L520 292M320 238L206 392M320 238L438 396" />
            <path class="secondary" d="M150 108C220 74 410 70 492 120M116 286C210 350 400 360 520 292" />
          </svg>
        </div>
        <div class="simulation-note">
          <b>IMAGE != ECOSYSTEM</b>
          <span>可生成的是外观，不可替代的是自我维持的关系。</span>
        </div>
      `);
    case "observer":
      return scene("scene-chapter", `
        ${frame("cropWatch", "chapter four / viewing room", "frame-main", "50% 50%")}
      `);
    case "action-loop":
      return scene("scene-action-loop", `
        <div class="loop-grid">
          <article><span>01</span><b>观察</b><p>停下来，看见一种生命。</p></article>
          <article><span>02</span><b>记录</b><p>拍摄、辨认、标注时间地点。</p></article>
          <article><span>03</span><b>理解</b><p>把个体放回生态关系。</p></article>
          <article><span>04</span><b>保护</b><p>改变行为，让现场继续存在。</p></article>
        </div>
        <div class="loop-arrow">OBSERVE -> RECORD -> UNDERSTAND -> PROTECT</div>
      `);
    case "forest":
      return scene("scene-wide", `
        ${frame("cropForest", "last forest", "frame-main", "50% 50%")}
        ${miniFrame("iconTree", "forest index")}
      `);
    case "butterfly":
      return scene("scene-wide", `
        ${frame("cropButterfly", "fragile life", "frame-main", "50% 50%")}
        ${miniFrame("iconButterfly", "butterfly")}
      `);
    case "video":
      return scene("scene-video scene-video-premiere", `
        <div class="film-strip-edge"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="panel">
          <div class="film-meta"><span>ARCHIVE 031 / VISUAL SUMMARY</span><span>34 SEC</span></div>
          <video src="./last-nature.mp4" poster="${visualAssets.cropClosing}" controls preload="metadata">当前浏览器不支持视频播放。</video>
          <div class="film-meta"><span>last-nature.mp4</span><span>Image2+Kling3.0 / AI film</span></div>
        </div>
        <div class="premiere-note">SCREENING ROOM / FINAL ARCHIVE</div>
      `);
    case "closing":
      return scene("scene-closing", `
        ${frame("cropClosing", "final leaf", "frame-main", "50% 50%")}
        <div class="scene-title">不要等自然成为档案，<br>才开始学习如何观看。</div>
      `);
    case "toc":
      return scene("scene-toc", `
        <div class="small-grid">
          ${miniFrame("cropCover", "序章", "frame-main", "50% 35%")}
          ${miniFrame("leafSeasons", "第一章")}
          ${miniFrame("cropLossCity", "第二章")}
          ${miniFrame("cropCabinet", "第三章")}
          ${miniFrame("cropWatch", "第四章")}
          ${miniFrame("cropAi", "尾声")}
        </div>
        <div class="scene-title">六段叙事 · 三十二页 · 一份档案</div>
      `);
    default:
      return scene("scene-cover", `${frame("cropCover", "archive view", "frame-main")}`);
  }
}
