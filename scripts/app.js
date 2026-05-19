function renderSlides() {
  const deck = document.getElementById("deck");
  const frameParam = new URLSearchParams(window.location.search).get("frame");
  const renderedSlides = frameParam
    ? slides.map((slide, index) => ({ slide, index })).filter(item => item.index === Number(frameParam) - 1)
    : slides.map((slide, index) => ({ slide, index }));
  deck.innerHTML = renderedSlides.map(({ slide, index }) => {
    const body = slide.body.map(line => `<p>${line}</p>`).join("");
    const tags = slide.tags.map(tag => `<span>${tag}</span>`).join("");
    const layout = `${slide.layout || ""} visual-${slide.visual}`.trim();
    const nameLine = slide.nameLine ? `<div class="student-line"><span>姓名：李梓闻</span><span>学院：计算机与信息科学学院 软件学院</span><span>学号：222023321062070</span></div>` : "";
    return `
      <section class="slide ${layout}" id="slide-${slide.no}" data-index="${index}" data-no="${slide.no}">
        <div class="slide-content">
          <h1>${slide.displayTitle || slide.title}</h1>
          ${slide.subtitle ? `<div class="subtitle">${slide.subtitle}</div>` : ""}
          <div class="copy">${body}</div>
          ${nameLine}
        </div>
        <div class="visual-wrap" aria-hidden="${slide.visual?.includes("splat") ? "false" : "true"}">${visualMarkup(slide.visual)}</div>
        <div class="keyword-strip">${tags}</div>
        <div class="slide-cue">${slide.cue || "LAST NATURE ARCHIVE"}</div>
      </section>
    `;
  }).join("");
}

renderSlides();

const sections = [...document.querySelectorAll(".slide")];
const railNumber = document.getElementById("railNumber");
const railPage = document.getElementById("railPage");
const progressBar = document.getElementById("progressBar");
const chapterChip = document.getElementById("chapterChip");
const notesPanel = document.getElementById("notesPanel");
const notesTitle = document.getElementById("notesTitle");
const notesText = document.getElementById("notesText");
const params = new URLSearchParams(window.location.search);
const frameParam = params.get("frame");
const isFrameMode = frameParam !== null;
const initialFrameIndex = Number(frameParam || 1) - 1;
let currentIndex = Math.max(0, Math.min(slides.length - 1, initialFrameIndex));

function setCurrent(index) {
  currentIndex = Math.max(0, Math.min(slides.length - 1, index));
  const slide = slides[currentIndex];
  sections.forEach(section => section.classList.toggle("active", Number(section.dataset.index) === currentIndex));
  railNumber.textContent = `ARCHIVE ${String(currentIndex + 1).padStart(3, "0")} / ${String(slides.length).padStart(3, "0")}`;
  railPage.textContent = `${slide.no} / ${slides.length}`;
  progressBar.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;
  chapterChip.innerHTML = `<b>${slide.chapter}</b><span>${slide.archive}</span>`;
  notesTitle.textContent = `${slide.no}｜${slide.title}`;
  notesText.textContent = slide.notes;
}

function goTo(index) {
  const nextIndex = Math.max(0, Math.min(slides.length - 1, index));
  if (isFrameMode) {
    const nextParams = new URLSearchParams(window.location.search);
    nextParams.set("frame", String(nextIndex + 1));
    window.location.search = nextParams.toString();
    return;
  }
  const target = sections[nextIndex];
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setCurrent(Number(entry.target.dataset.index));
    }
  });
}, { threshold: 0.56 });

sections.forEach(section => observer.observe(section));
setCurrent(currentIndex);

function applyInitialTarget() {
  const params = new URLSearchParams(window.location.search);
  const slideParam = params.get("slide");
  const hashTarget = window.location.hash ? document.querySelector(window.location.hash) : null;
  const paramTarget = slideParam ? sections[Number(slideParam) - 1] : null;
  const target = hashTarget || paramTarget;
  if (!target) return;
  const index = Number(target.dataset.index || 0);
  setCurrent(index);
  const jump = () => {
    const top = target.offsetTop;
    document.documentElement.scrollTop = top;
    document.body.scrollTop = top;
    target.scrollIntoView({ behavior: "auto", block: "start" });
  };
  requestAnimationFrame(() => {
    jump();
    setTimeout(() => {
      jump();
      setCurrent(index);
    }, 80);
    setTimeout(() => setCurrent(index), 320);
  });
}

if (document.readyState === "complete") {
  requestAnimationFrame(applyInitialTarget);
} else {
  window.addEventListener("load", applyInitialTarget);
}

document.getElementById("prevBtn").addEventListener("click", () => goTo(currentIndex - 1));
document.getElementById("nextBtn").addEventListener("click", () => goTo(currentIndex + 1));
document.getElementById("notesToggle").addEventListener("click", () => notesPanel.classList.toggle("open"));

window.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const keysNext = ["ArrowDown", "ArrowRight", "PageDown", " "];
  const keysPrev = ["ArrowUp", "ArrowLeft", "PageUp"];
  if (keysNext.includes(event.key)) {
    event.preventDefault();
    goTo(currentIndex + 1);
  } else if (keysPrev.includes(event.key)) {
    event.preventDefault();
    goTo(currentIndex - 1);
  } else if (event.key === "Home") {
    event.preventDefault();
    goTo(0);
  } else if (event.key === "End") {
    event.preventDefault();
    goTo(slides.length - 1);
  } else if (event.key.toLowerCase() === "n") {
    notesPanel.classList.toggle("open");
  }
});
