const leafSvg = `
  <svg viewBox="0 0 220 260" aria-hidden="true">
    <path class="main-leaf" d="M111 236C37 171 36 79 112 22c82 51 77 148-1 214Z"/>
    <path class="leaf-vein" d="M111 229C110 173 111 104 113 31M112 105c-35-10-51-31-65-52M112 133c39-9 58-32 75-57M111 166c-32 2-54-11-76-33M112 187c32 0 54-13 76-35"/>
  </svg>`;

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const visualAssets = {
  hero: "./assets/archive-hero.png",
  moments: "./assets/nature-moments.png",
  loss: "./assets/loss-archive.png",
  specimen: "./assets/specimen-grid.png",
  observer: "./assets/observer-sequence.png",
  icons: "./assets/nature-icon-board.png",
  leafSeasons: "./assets/crops/moment-leaf-seasons.png",
  windMoment: "./assets/crops/moment-wind.png",
  riverMoment: "./assets/crops/moment-river.png",
  sunsetMoment: "./assets/crops/moment-sunset.png",
  lossCity: "./assets/crops/loss-city.png",
  lossScreen: "./assets/crops/loss-screen.png",
  lossCabinet: "./assets/crops/loss-cabinet.png",
  lossSound: "./assets/crops/loss-sound.png",
  archiveLeaf: "./assets/crops/archive-leaf-file.png",
  archiveAudio: "./assets/crops/archive-audio.png",
  archiveWater: "./assets/crops/archive-water.png",
  archiveAi: "./assets/crops/archive-ai-forest.png",
  watchExhibit: "./assets/crops/watch-exhibit.png",
  watchForest: "./assets/crops/watch-forest-room.png",
  watchButterfly: "./assets/crops/watch-butterfly-child.png",
  watchLeaf: "./assets/crops/watch-leaf-close.png",
  iconLeaf: "./assets/crops/icon-leaf.png",
  iconWind: "./assets/crops/icon-wind.png",
  iconRiver: "./assets/crops/icon-river.png",
  iconSunset: "./assets/crops/icon-sunset.png",
  iconTree: "./assets/crops/icon-tree.png",
  iconBird: "./assets/crops/icon-bird.png",
  iconButterfly: "./assets/crops/icon-butterfly.png",
  iconWaterdrop: "./assets/crops/icon-waterdrop.png",
  iconSpecimen: "./assets/crops/icon-specimen.png",
  iconWaveform: "./assets/crops/icon-waveform.png",
  iconMap: "./assets/crops/icon-map.png",
  iconAiTree: "./assets/crops/icon-ai-tree.png",
  iconCity: "./assets/crops/icon-city.png",
  iconFolder: "./assets/crops/icon-folder.png",
  iconSprout: "./assets/crops/icon-sprout.png",
  iconMagnify: "./assets/crops/icon-magnify.png",
  cropCover: "./assets/editorial-crops/01-cover-21x9.jpg",
  cropLeafChapter: "./assets/editorial-crops/05-leaf-chapter-21x9.jpg",
  cropRiver: "./assets/editorial-crops/08-river-16x9.jpg",
  cropSunset: "./assets/editorial-crops/09-sunset-16x9.jpg",
  cropLossCity: "./assets/editorial-crops/10-loss-city-21x9.jpg",
  cropScreen: "./assets/editorial-crops/12-screen-16x9.jpg",
  cropCabinet: "./assets/editorial-crops/15-cabinet-21x9.jpg",
  cropLeafDossier: "./assets/editorial-crops/16-leaf-4x5.jpg",
  cropAudioDossier: "./assets/editorial-crops/17-audio-4x5.jpg",
  cropWaterDossier: "./assets/editorial-crops/18-water-4x5.jpg",
  cropAi: "./assets/editorial-crops/19-ai-16x9.jpg",
  cropWatch: "./assets/editorial-crops/20-watch-21x9.jpg",
  cropForest: "./assets/editorial-crops/21-forest-16x9.jpg",
  cropButterfly: "./assets/editorial-crops/22-butterfly-16x9.jpg",
  cropClosing: "./assets/editorial-crops/24-leaf-close-16x9.jpg"
};

function curated(code, label, inner, extra = "") {
  return `<div class="curated ${extra}" data-code="${code}">
    <div class="museum-label">${label}</div>
    ${inner}
  </div>`;
}

function imageCard(asset, caption, cls = "", pos = "50% 50%") {
  return `<figure class="image-card ${cls}" style="--pos:${pos}">
    <img src="${visualAssets[asset]}" alt="" loading="lazy">
    <figcaption>${caption}</figcaption>
  </figure>`;
}

function artPlate(asset, label, focus = "50% 50%", variant = "") {
  return `<div class="art-plate ${variant}" style="--focus:${focus}">
    <img src="${visualAssets[asset]}" alt="" loading="lazy">
    <div class="art-label"><i></i>${label}</div>
    <div class="art-index">LAST NATURE ARCHIVE</div>
  </div>`;
}

function motes(points = [[18,22],[72,18],[86,45],[24,68],[64,78]]) {
  return points.map(([x, y], index) => `<i class="mote" style="left:${x}%;top:${y}%;animation-delay:${index * 0.42}s"></i>`).join("");
}

function archiveThreads() {
  return `<div class="specimen-thread thread-a"></div><div class="specimen-thread thread-b"></div><div class="specimen-thread thread-c"></div>`;
}

function pulseRings() {
  return `<div class="pulse-ring r1"></div><div class="pulse-ring r2"></div>`;
}

function dataStack() {
  return `<div class="data-stack"><span></span><span></span><span></span><span></span></div>`;
}
