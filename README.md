# 人类最后一次看见自然

HTML 交互网页 PPT，设定为“未来自然档案馆”。当前版本共 32 页，加入了城市化、生物多样性下降、灭绝风险、声景遮蔽与真实自然档案系统等资料支撑。

## 打开方式

直接用浏览器打开 `index.html` 即可。页面支持鼠标滚动、触控板滚动、键盘方向键、空格、Home、End。

## 展示信息

- 首页与结尾页已填入：李梓闻 / 计算机与信息科学学院 软件学院 / 222023321062070。
- 第 31 页预留视频：把短片文件放在同一目录，并命名为 `last-nature.mp4`。
- 点击右上角“讲解词”可以查看当前页讲解词；键盘按 `N` 也可以切换。

## 资料来源

- IPBES Global Assessment：约 100 万种动植物面临灭绝风险。
- WWF / ZSL Living Planet Report 2024：1970-2020 年受监测野生动物种群平均规模下降 73%。
- UN DESA World Urbanization Prospects 2018：2050 年全球约 68% 人口预计生活在城市地区。
- GBIF、Cornell Macaulay Library、U.S. National Park Service：用于支撑自然数据、野生动物媒体档案与自然声景保护的页面。

## 文件

- `index.html`：页面骨架与资源入口。
- `styles/main.css`：完整视觉样式与响应式规则。
- `scripts/config.js`：全局素材路径与基础配置。
- `scripts/slides.js`：每页文案、章节、标签与讲解词数据。
- `scripts/visuals.js`：右侧视觉场景模板与 HTML 片段生成。
- `scripts/app.js`：渲染、翻页、进度条、讲解词等交互逻辑。
- `assets/archive-hero.png` 等：每页右侧展示动效使用的自然档案视觉资产。
- `VIDEO_PROMPT.md`：AI 视觉短片提示词、结构和字幕。
