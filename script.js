const configData = {
  bodyType: [
    {
      key: "airliner",
      label: "民航客机",
      description: "长机身、圆润稳定，适合客运与长航程任务。",
      short: "稳定巡航",
      stats: { speed: 0, stability: 20, fuelEfficiency: 15, maneuverability: -10 },
      science: "民航客机通常追求高升阻比、良好舒适性和稳定巡航能力，因此机身更长、翼展更大，强调效率与安全。"
    },
    {
      key: "fighter",
      label: "战斗机",
      description: "尖锐机头、高速姿态，强调推重比和机动响应。",
      short: "高速突防",
      stats: { speed: 30, stability: 0, fuelEfficiency: -20, maneuverability: 25 },
      science: "战斗机重视高速截击和高机动规避能力，因此气动布局更偏向低阻高速与敏捷操控。"
    },
    {
      key: "propPlane",
      label: "螺旋桨飞机",
      description: "机体轻巧，适合低速飞行与中低空任务。",
      short: "节能低速",
      stats: { speed: -10, stability: 10, fuelEfficiency: 25, maneuverability: 0 },
      science: "螺旋桨飞机在低速和中低空环境中效率较高，常见于训练、通航、巡逻和短途运输任务。"
    },
    {
      key: "drone",
      label: "无人机",
      description: "轻量化结构，依靠飞控与旋翼保持灵活飞行。",
      short: "智能机动",
      stats: { speed: 5, stability: 10, fuelEfficiency: 0, maneuverability: 20 },
      science: "无人机依靠飞控系统、传感器和动力布局保持稳定，适用于侦察、巡检、应急救援等多种场景。"
    }
  ],
  wingType: [
    {
      key: "straight",
      label: "平直翼",
      description: "低速表现友好，结构直观，稳定性较好。",
      stats: { speed: 0, stability: 15, fuelEfficiency: 5, maneuverability: 0 },
      science: "平直翼在较低速度下拥有较好的升力表现与可控性，因此常见于训练机、运输机和部分通航飞机。"
    },
    {
      key: "swept",
      label: "后掠翼",
      description: "降低高速阻力，适合喷气巡航与高速飞行。",
      stats: { speed: 20, stability: -5, fuelEfficiency: 0, maneuverability: 5 },
      science: "后掠翼可以减小高速飞行时的阻力，常见于喷气式客机和战斗机，适合高速巡航，但低速稳定性相对较弱。"
    },
    {
      key: "delta",
      label: "三角翼",
      description: "速度感强，适合高机动与高迎角动作。",
      stats: { speed: 25, stability: 0, fuelEfficiency: -10, maneuverability: 15 },
      science: "三角翼在高速区域具有良好表现，也适合高机动动作，但通常会带来更高阻力和燃油消耗。"
    },
    {
      key: "highAspect",
      label: "大展弦比机翼",
      description: "强调升阻比，适合长航时和长距离飞行。",
      stats: { speed: -5, stability: 15, fuelEfficiency: 25, maneuverability: -5 },
      science: "大展弦比机翼通常具有较好的升阻比，适合长航时、长航程飞行，例如滑翔机、侦察机和部分无人机。"
    }
  ],
  engineType: [
    {
      key: "propeller",
      label: "螺旋桨发动机",
      description: "燃油效率高，适合低速和中低空飞行。",
      stats: { speed: -5, stability: 0, fuelEfficiency: 25, maneuverability: 0 },
      science: "螺旋桨发动机结构简单、燃油效率较高，适合低速和中低空飞行，但速度通常低于喷气发动机。"
    },
    {
      key: "jet",
      label: "喷气发动机",
      description: "推力强，适合高速巡航与高空飞行。",
      stats: { speed: 30, stability: 0, fuelEfficiency: -20, maneuverability: 5 },
      science: "喷气发动机可以提供更强推力，适合高速飞行和高空巡航，但燃油消耗较大，对结构设计要求更高。"
    },
    {
      key: "twin",
      label: "双发发动机",
      description: "双发冗余更高，兼顾稳定与性能。",
      stats: { speed: 10, stability: 20, fuelEfficiency: -5, maneuverability: 0 },
      science: "双发动力布局通常能带来更好的冗余和推力分配，在运输和中大型飞机中较常见。"
    },
    {
      key: "quad",
      label: "四旋翼动力",
      description: "上下姿态控制灵活，悬停能力突出。",
      stats: { speed: -10, stability: 10, fuelEfficiency: 0, maneuverability: 25 },
      science: "四旋翼动力通过多个旋翼共同调节姿态与升力，控制灵活，适合低空精细机动和悬停任务。"
    }
  ],
  color: [
    { key: "skyBlue", label: "天空蓝", value: "#69b9ff", accent: "#d9f2ff", description: "清爽明亮，具有典型航空科技感。" },
    { key: "flameRed", label: "火焰红", value: "#ff6262", accent: "#ffd0be", description: "速度感强，视觉辨识度高。" },
    { key: "armyGreen", label: "军绿色", value: "#6d8d58", accent: "#d5dfb6", description: "适合军事与救援场景。" },
    { key: "silver", label: "银白色", value: "#cfd8ea", accent: "#ffffff", description: "金属感强，体现专业航空工业气质。" },
    { key: "techPurple", label: "科技紫", value: "#8b7cff", accent: "#efe5ff", description: "未来感突出，适合创意展示。" }
  ],
  missionType: [
    {
      key: "passenger",
      label: "民用客运",
      description: "更看重稳定性与燃油效率。",
      weights: { speed: 0.15, stability: 0.34, fuelEfficiency: 0.31, maneuverability: 0.2 },
      science: "客运任务强调舒适、安全与经济性，因此对稳定巡航和燃油效率要求较高。"
    },
    {
      key: "combat",
      label: "军事突防",
      description: "强调速度和机动性，要求快速进入与脱离战区。",
      weights: { speed: 0.35, stability: 0.12, fuelEfficiency: 0.1, maneuverability: 0.43 },
      science: "军事突防需要高速接敌、规避威胁与快速机动，因此速度与机动性最为关键。"
    },
    {
      key: "cargo",
      label: "物资运输",
      description: "追求稳定、可靠和远距离运输能力。",
      weights: { speed: 0.14, stability: 0.36, fuelEfficiency: 0.32, maneuverability: 0.18 },
      science: "运输任务往往关注稳定承载与航程效率，需要飞机拥有可靠的姿态和良好油耗表现。"
    },
    {
      key: "rescue",
      label: "应急救援",
      description: "强调响应速度、稳定飞行和低空灵活机动。",
      weights: { speed: 0.18, stability: 0.32, fuelEfficiency: 0.12, maneuverability: 0.38 },
      science: "应急救援经常面对复杂天气和地形环境，因此既要稳定，也要具备较强低空机动能力。"
    },
    {
      key: "recon",
      label: "空中侦察",
      description: "重视长航时和持续稳定的观察能力。",
      weights: { speed: 0.12, stability: 0.34, fuelEfficiency: 0.38, maneuverability: 0.16 },
      science: "侦察任务通常希望飞机长时间保持稳定与续航，因此燃油效率和稳定性更重要。"
    }
  ],
  trajectories: [
    {
      key: "takeoff",
      label: "起飞爬升",
      description: "从跑道滑跑后抬头上升，逐渐进入天空。",
      cssClass: "flight-active-takeoff",
      hint: "抬轮离地，迎角增加，向右上方爬升。"
    },
    {
      key: "cruise",
      label: "直线巡航",
      description: "平稳从左向右飞行，观察云层缓慢漂移。",
      cssClass: "flight-active-cruise",
      hint: "保持平衡与姿态稳定，进入标准巡航状态。"
    },
    {
      key: "circle",
      label: "盘旋飞行",
      description: "沿圆弧轨迹飞行，展示航空运动美感。",
      cssClass: "flight-active-circle",
      hint: "通过盘旋飞行展示转弯半径与机动姿态。"
    },
    {
      key: "dive",
      label: "俯冲加速",
      description: "从高处快速掠过，配合速度线增强张力。",
      cssClass: "flight-active-dive",
      hint: "俯冲释放势能，速度明显提升。"
    },
    {
      key: "landing",
      label: "降落滑行",
      description: "逐步下滑接地，随后水平减速滑行。",
      cssClass: "flight-active-landing",
      hint: "控制下降率与接地姿态，完成着陆。"
    }
  ]
};

const SELECTION_GROUPS = ["bodyType", "wingType", "engineType", "color", "missionType"];
const BASE_STATS = {
  speed: 50,
  stability: 50,
  fuelEfficiency: 50,
  maneuverability: 50
};
const GAME_DEFAULT_Y = 180;

const state = {
  selections: {
    bodyType: "airliner",
    wingType: "straight",
    engineType: "twin",
    color: "skyBlue",
    missionType: "passenger"
  },
  activeTrajectory: "takeoff",
  stats: null,
  flightTimeout: null,
  preview3D: {
    rotationX: -18,
    rotationY: 26,
    rotationZ: -4,
    dragging: false,
    pointerId: null,
    lastX: 0,
    lastY: 0
  }
};

const statMeta = [
  { key: "speed", label: "速度", color: "linear-gradient(90deg, #6fe5ff, #7ea7ff)" },
  { key: "stability", label: "稳定性", color: "linear-gradient(90deg, #84ffc5, #61c7ff)" },
  { key: "fuelEfficiency", label: "燃油效率", color: "linear-gradient(90deg, #7effb2, #b5ffef)" },
  { key: "maneuverability", label: "机动性", color: "linear-gradient(90deg, #ffbc74, #ff6f92)" },
  { key: "missionScore", label: "任务适配度", color: "linear-gradient(90deg, #a38cff, #63d6ff)" }
];

const dom = {
  aircraftStage: document.getElementById("aircraftStage"),
  previewMotionLayer: document.getElementById("previewMotionLayer"),
  previewSpecular: document.getElementById("previewSpecular"),
  previewShadowGroup: document.getElementById("previewShadowGroup"),
  previewDepthGroup: document.getElementById("previewDepthGroup"),
  previewFarSideGroup: document.getElementById("previewFarSideGroup"),
  previewNearSideGroup: document.getElementById("previewNearSideGroup"),
  previewGroup: document.getElementById("previewAircraftGroup"),
  flightGroup: document.getElementById("flightAircraftGroup"),
  craftName: document.getElementById("craftName"),
  craftFocus: document.getElementById("craftFocus"),
  statList: document.getElementById("statList"),
  totalScore: document.getElementById("totalScore"),
  scoreTag: document.getElementById("scoreTag"),
  scienceHeadline: document.getElementById("scienceHeadline"),
  scienceList: document.getElementById("scienceList"),
  trajectoryToolbar: document.getElementById("trajectoryToolbar"),
  flightPlane: document.getElementById("flightPlane"),
  flightModeLabel: document.getElementById("flightModeLabel"),
  flightHint: document.getElementById("flightHint"),
  speedLines: document.getElementById("speedLines"),
  startFlightBtn: document.getElementById("startFlightBtn"),
  resetFlightBtn: document.getElementById("resetFlightBtn"),
  startChallengeBtn: document.getElementById("startChallengeBtn"),
  restartChallengeBtn: document.getElementById("restartChallengeBtn"),
  resultList: document.getElementById("resultList"),
  finalScoreValue: document.getElementById("finalScoreValue"),
  rankLabel: document.getElementById("rankLabel"),
  distanceValue: document.getElementById("distanceValue"),
  fuelValue: document.getElementById("fuelValue"),
  collisionValue: document.getElementById("collisionValue"),
  gameStateValue: document.getElementById("gameStateValue"),
  overlay: document.getElementById("gameOverlay"),
  overlayText: document.getElementById("overlayText"),
  overlayActionBtn: document.getElementById("overlayActionBtn"),
  gameCanvas: document.getElementById("gameCanvas")
};

const game = {
  ctx: dom.gameCanvas.getContext("2d"),
  running: false,
  distance: 0,
  fuel: 100,
  collisions: 0,
  player: {
    x: 100,
    y: GAME_DEFAULT_Y,
    targetY: GAME_DEFAULT_Y,
    width: 94,
    height: 48,
    velocityY: 0
  },
  obstacles: [],
  lastTimestamp: 0,
  spawnTimer: 0,
  profile: null,
  animationId: null,
  keys: {
    up: false,
    down: false
  },
  result: null,
  lastCollisionType: ""
};

function getOption(group, key) {
  return configData[group].find((item) => item.key === key);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  const size = normalized.length === 3 ? 1 : 2;
  const expand = size === 1
    ? normalized.split("").map((char) => char + char)
    : [normalized.slice(0, 2), normalized.slice(2, 4), normalized.slice(4, 6)];

  return {
    r: Number.parseInt(expand[0], 16),
    g: Number.parseInt(expand[1], 16),
    b: Number.parseInt(expand[2], 16)
  };
}

function rgbString(hex, alpha = 1) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function blendHex(primary, secondary, ratio) {
  const a = hexToRgb(primary);
  const b = hexToRgb(secondary);
  const mix = (start, end) => Math.round(start + (end - start) * ratio);
  const channelToHex = (channel) => channel.toString(16).padStart(2, "0");

  return `#${channelToHex(mix(a.r, b.r))}${channelToHex(mix(a.g, b.g))}${channelToHex(mix(a.b, b.b))}`;
}

function getCraftPalette(color) {
  return {
    base: color.value,
    accent: color.accent,
    edge: blendHex(color.accent, "#ffffff", 0.4),
    dark: blendHex(color.value, "#07101f", 0.64),
    deeper: blendHex(color.value, "#050a14", 0.82),
    highlight: blendHex(color.accent, "#ffffff", 0.65),
    panel: blendHex(color.value, "#1a3059", 0.36),
    wingShadow: blendHex(color.value, "#08111f", 0.56),
    glow: rgbString(color.accent, 0.4),
    glowStrong: rgbString(color.accent, 0.7),
    burnerA: "#63d9ff",
    burnerB: color.key === "techPurple" ? "#b38cff" : "#71ffd6",
    burnerC: color.key === "flameRed" ? "#ffd67b" : "#baf5ff"
  };
}

function resetControlKeys() {
  game.keys.up = false;
  game.keys.down = false;
}

function stopGameLoop() {
  if (game.animationId) {
    cancelAnimationFrame(game.animationId);
    game.animationId = null;
  }
}

function buildOptions() {
  SELECTION_GROUPS.forEach((group) => {
    const container = document.getElementById(`${group}Options`);
    if (!container) {
      return;
    }

    container.innerHTML = configData[group]
      .map((item) => {
        const isColor = group === "color";
        const prefix = isColor ? `<span class="color-swatch" style="background:${item.value}"></span>` : "";
        return `
          <button class="option-btn ${state.selections[group] === item.key ? "active" : ""}" type="button" data-group="${group}" data-key="${item.key}">
            <span>${prefix}${item.label}</span>
            <small>${item.description}</small>
          </button>
        `;
      })
      .join("");
  });
}

function buildTrajectoryOptions() {
  dom.trajectoryToolbar.innerHTML = configData.trajectories
    .map(
      (item) => `
        <button class="trajectory-btn ${state.activeTrajectory === item.key ? "active" : ""}" type="button" data-trajectory="${item.key}">
          <span>${item.label}</span>
          <small>${item.description}</small>
        </button>
      `
    )
    .join("");
}

function calculateStats() {
  const base = { ...BASE_STATS };

  ["bodyType", "wingType", "engineType"].forEach((group) => {
    const selected = getOption(group, state.selections[group]);
    Object.keys(base).forEach((key) => {
      base[key] += selected.stats[key] || 0;
    });
  });

  Object.keys(base).forEach((key) => {
    base[key] = clamp(Math.round(base[key]), 0, 100);
  });

  const mission = getOption("missionType", state.selections.missionType);
  const missionScore = Math.round(
    base.speed * mission.weights.speed +
      base.stability * mission.weights.stability +
      base.fuelEfficiency * mission.weights.fuelEfficiency +
      base.maneuverability * mission.weights.maneuverability
  );

  const total = Math.round(
    (base.speed + base.stability + base.fuelEfficiency + base.maneuverability + missionScore) / 5
  );

  state.stats = {
    ...base,
    missionScore: clamp(missionScore, 0, 100),
    total
  };
}

function getScoreTag(total) {
  if (total >= 86) return "高性能航空方案";
  if (total >= 72) return "均衡型飞行设计";
  if (total >= 58) return "可执行原型机";
  return "待优化试验方案";
}

function getCraftName() {
  const body = getOption("bodyType", state.selections.bodyType);
  const wing = getOption("wingType", state.selections.wingType);
  const mission = getOption("missionType", state.selections.missionType);
  return `${body.label}${wing.label}${mission.label}号`;
}

function getCraftFocus() {
  const body = getOption("bodyType", state.selections.bodyType);
  const engine = getOption("engineType", state.selections.engineType);
  return `${body.short} / ${engine.label}`;
}

function renderStats() {
  dom.statList.innerHTML = statMeta
    .map((item) => {
      const value = state.stats[item.key];
      return `
        <div class="stat-item">
          <div class="stat-top">
            <span>${item.label}</span>
            <span>${value}</span>
          </div>
          <div class="stat-bar">
            <div class="stat-fill" style="width:${value}%;background:${item.color};"></div>
          </div>
        </div>
      `;
    })
    .join("");

  dom.totalScore.textContent = String(state.stats.total);
  dom.scoreTag.textContent = getScoreTag(state.stats.total);
  dom.craftName.textContent = getCraftName();
  dom.craftFocus.textContent = getCraftFocus();
}

function renderScience() {
  const body = getOption("bodyType", state.selections.bodyType);
  const wing = getOption("wingType", state.selections.wingType);
  const engine = getOption("engineType", state.selections.engineType);
  const mission = getOption("missionType", state.selections.missionType);

  dom.scienceHeadline.textContent = `当前方案更适合「${mission.label}」任务，系统判断其核心优势来自 ${body.label} + ${wing.label} + ${engine.label} 的组合。`;

  const items = [
    { title: body.label, text: body.science },
    { title: wing.label, text: wing.science },
    { title: engine.label, text: engine.science },
    { title: mission.label, text: mission.science }
  ];

  dom.scienceList.innerHTML = items
    .map(
      (item) => `
        <div class="science-card">
          <strong>${item.title}</strong>
          <span>${item.text}</span>
        </div>
      `
    )
    .join("");
}

function buildPlaneSVGMarkup(scaleMode = "preview") {
  const body = getOption("bodyType", state.selections.bodyType);
  const wing = getOption("wingType", state.selections.wingType);
  const engine = getOption("engineType", state.selections.engineType);
  const color = getOption("color", state.selections.color);
  const palette = getCraftPalette(color);

  const isDrone = body.key === "drone";
  const isProp = body.key === "propPlane" || engine.key === "propeller";
  const isFighter = body.key === "fighter";
  const isPreviewScale = scaleMode.startsWith("preview");
  const isShadowMode = scaleMode === "previewShadow";
  const isDepthMode = scaleMode === "previewDepth";
  const isNearSideMode = scaleMode === "previewNearSide";
  const isFarSideMode = scaleMode === "previewFarSide";
  const isSideMode = isNearSideMode || isFarSideMode;
  const width = isPreviewScale ? 640 : 320;
  const height = isPreviewScale ? 360 : 180;
  const scale = isPreviewScale ? 1 : 0.5;
  const centerX = width * 0.5;
  const centerY = height * 0.53;
  const prefix = `craft-${scaleMode}`;
  const auraOpacity = isPreviewScale ? 0.7 : 0.4;
  const glowStd = isPreviewScale ? 10 : 6;
  const depthX = isPreviewScale ? 10 : 6;
  const depthY = isPreviewScale ? 14 : 8;

  const defs = `
    <defs>
      <linearGradient id="${prefix}-metal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${palette.highlight}"></stop>
        <stop offset="18%" stop-color="${color.value}"></stop>
        <stop offset="58%" stop-color="${palette.panel}"></stop>
        <stop offset="100%" stop-color="${palette.dark}"></stop>
      </linearGradient>
      <linearGradient id="${prefix}-wing" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${palette.highlight}" stop-opacity="0.92"></stop>
        <stop offset="32%" stop-color="${color.value}" stop-opacity="0.96"></stop>
        <stop offset="100%" stop-color="${palette.wingShadow}" stop-opacity="1"></stop>
      </linearGradient>
      <linearGradient id="${prefix}-underside" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${rgbString(color.accent, 0.38)}"></stop>
        <stop offset="100%" stop-color="${palette.deeper}"></stop>
      </linearGradient>
      <linearGradient id="${prefix}-canopy" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${rgbString("#ffffff", 0.65)}"></stop>
        <stop offset="28%" stop-color="${rgbString(color.accent, 0.42)}"></stop>
        <stop offset="100%" stop-color="${rgbString("#030814", 0.84)}"></stop>
      </linearGradient>
      <linearGradient id="${prefix}-energy" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${rgbString(color.accent, 0)}"></stop>
        <stop offset="42%" stop-color="${rgbString(color.accent, 0.9)}"></stop>
        <stop offset="100%" stop-color="${rgbString(color.value, 0)}"></stop>
      </linearGradient>
      <linearGradient id="${prefix}-burner" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${palette.burnerA}" stop-opacity="0.95"></stop>
        <stop offset="45%" stop-color="${palette.burnerB}" stop-opacity="0.82"></stop>
        <stop offset="100%" stop-color="${palette.burnerC}" stop-opacity="0"></stop>
      </linearGradient>
      <radialGradient id="${prefix}-pulse" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${rgbString(color.accent, 0.86)}"></stop>
        <stop offset="55%" stop-color="${rgbString(color.value, 0.34)}"></stop>
        <stop offset="100%" stop-color="${rgbString(color.value, 0)}"></stop>
      </radialGradient>
      <filter id="${prefix}-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="0" stdDeviation="${glowStd}" flood-color="${palette.glowStrong}" flood-opacity="0.45"></feDropShadow>
      </filter>
      <filter id="${prefix}-shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="16" stdDeviation="${isPreviewScale ? "18" : "10"}" flood-color="rgba(2, 6, 16, 0.46)" flood-opacity="0.55"></feDropShadow>
      </filter>
      <clipPath id="${prefix}-clip-left" clipPathUnits="userSpaceOnUse">
        <rect x="0" y="0" width="${width / 2}" height="${height}"></rect>
      </clipPath>
      <clipPath id="${prefix}-clip-right" clipPathUnits="userSpaceOnUse">
        <rect x="${width / 2}" y="0" width="${width / 2}" height="${height}"></rect>
      </clipPath>
    </defs>
  `;

  const modeOpacity = isShadowMode ? 0.22 : isDepthMode ? 0.55 : isSideMode ? 0.72 : 1;
  const modeStroke = isShadowMode ? rgbString("#030814", 0.22) : isDepthMode ? rgbString("#04101c", 0.26) : isSideMode ? rgbString("#0a1424", 0.32) : palette.edge;
  const modeMetalFill = isShadowMode
    ? rgbString("#04101b", 0.88)
    : isDepthMode
      ? rgbString(palette.deeper, 0.94)
      : isSideMode
        ? rgbString(palette.dark, 0.86)
        : `url(#${prefix}-metal)`;
  const modeWingFill = isShadowMode
    ? rgbString("#06111d", 0.88)
    : isDepthMode
      ? rgbString(palette.deeper, 0.82)
      : isSideMode
        ? rgbString(palette.wingShadow, 0.92)
        : `url(#${prefix}-wing)`;
  const modeUndersideFill = isShadowMode
    ? rgbString("#040d16", 0.9)
    : isDepthMode
      ? rgbString(palette.dark, 0.88)
      : isSideMode
        ? rgbString(palette.deeper, 0.86)
        : `url(#${prefix}-underside)`;
  const clipHalf = isNearSideMode
    ? (state.preview3D.rotationY >= 0 ? "left" : "right")
    : isFarSideMode
      ? (state.preview3D.rotationY >= 0 ? "right" : "left")
      : null;
  const clipAttr = clipHalf ? ` clip-path="url(#${prefix}-clip-${clipHalf})"` : "";

  if (isDrone) {
    const rotorAnimation = '<animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="0.22s" repeatCount="indefinite"></animateTransform>';
    const droneArmCore = `
      <path d="M-108 -82 L-22 -16 L-8 -24 L-92 -98 Z" fill="${modeWingFill}" stroke="${modeStroke}" stroke-width="3"></path>
      <path d="M108 -82 L22 -16 L8 -24 L92 -98 Z" fill="${modeWingFill}" stroke="${modeStroke}" stroke-width="3"></path>
      <path d="M-108 82 L-22 16 L-8 24 L-92 98 Z" fill="${modeUndersideFill}" stroke="${modeStroke}" stroke-width="2.5"></path>
      <path d="M108 82 L22 16 L8 24 L92 98 Z" fill="${modeUndersideFill}" stroke="${modeStroke}" stroke-width="2.5"></path>
    `;
    const droneDepth = `
      <g transform="translate(${depthX}, ${depthY})" opacity="0.7">
        <path d="M-74 0 Q-42 -38 0 -38 Q42 -38 74 0 Q42 38 0 38 Q-42 38 -74 0 Z" fill="${rgbString(palette.deeper, 0.92)}"></path>
        <path d="M-108 -82 L-22 -16 L-8 -24 L-92 -98 Z" fill="${rgbString(palette.deeper, 0.78)}" stroke="${rgbString("#020812", 0.38)}" stroke-width="3"></path>
        <path d="M108 -82 L22 -16 L8 -24 L92 -98 Z" fill="${rgbString(palette.deeper, 0.78)}" stroke="${rgbString("#020812", 0.38)}" stroke-width="3"></path>
        <path d="M-108 82 L-22 16 L-8 24 L-92 98 Z" fill="${rgbString(palette.dark, 0.88)}" stroke="${rgbString("#020812", 0.32)}" stroke-width="2.5"></path>
        <path d="M108 82 L22 16 L8 24 L92 98 Z" fill="${rgbString(palette.dark, 0.88)}" stroke="${rgbString("#020812", 0.32)}" stroke-width="2.5"></path>
      </g>
    `;

    return `
      ${defs}
      <g transform="translate(${centerX}, ${centerY}) scale(${scale})"${clipAttr}>
        <ellipse cx="0" cy="0" rx="196" ry="118" fill="url(#${prefix}-pulse)" opacity="${auraOpacity * 0.32}"></ellipse>
        <g filter="url(#${prefix}-shadow)" opacity="${modeOpacity}">
          <g filter="url(#${prefix}-glow)">
            ${droneDepth}
            ${droneArmCore}
            <path d="M-72 0 Q-40 -34 0 -34 Q40 -34 72 0 Q40 34 0 34 Q-40 34 -72 0 Z" fill="${modeMetalFill}" stroke="${modeStroke}" stroke-width="4"></path>
            <path d="M-64 6 Q-34 30 0 30 Q34 30 64 6 Q34 46 0 46 Q-34 46 -64 6 Z" fill="${rgbString(palette.deeper, 0.72)}" opacity="0.76"></path>
            <path d="M-46 0 Q-18 -18 18 -18 Q34 -18 48 -6 Q28 4 -4 8 Q-28 8 -46 0 Z" fill="${isPreviewScale && !isSideMode && !isDepthMode && !isShadowMode ? `url(#${prefix}-canopy)` : rgbString("#102341", 0.82)}" opacity="0.92"></path>
            <path d="M-42 -10 L36 -16 L54 -4 L-24 0 Z" fill="rgba(255,255,255,0.18)"></path>
            <path d="M-28 -2 L24 -2" stroke="${rgbString(color.accent, 0.58)}" stroke-width="3" stroke-linecap="round"></path>
            <ellipse cx="0" cy="8" rx="42" ry="14" fill="${rgbString("#ffffff", 0.08)}"></ellipse>
            ${[-120, 120].map((x) => `
              ${[-88, 88].map((y) => `
                <g transform="translate(${x}, ${y})">
                  <ellipse cy="10" rx="26" ry="10" fill="${rgbString(palette.deeper, 0.64)}"></ellipse>
                  <circle r="30" fill="${rgbString(color.accent, 0.12)}"></circle>
                  <circle r="22" fill="${isShadowMode ? rgbString("#04101b",0.9) : palette.deeper}" stroke="${modeStroke}" stroke-width="3"></circle>
                  <circle r="11" fill="url(#${prefix}-pulse)"></circle>
                  <g>${rotorAnimation}
                    <line x1="-30" y1="0" x2="30" y2="0" stroke="${palette.highlight}" stroke-width="4" stroke-linecap="round"></line>
                    <line x1="0" y1="-30" x2="0" y2="30" stroke="${palette.highlight}" stroke-width="4" stroke-linecap="round"></line>
                  </g>
                </g>
              `).join("")}
            `).join("")}
            <path d="M-16 0 L16 0" stroke="url(#${prefix}-energy)" stroke-width="5" stroke-linecap="round"></path>
          </g>
        </g>
      </g>
    `;
  }

  const bodyPath = body.key === "airliner"
    ? "M-214 0 Q-184 -16 -148 -30 Q-78 -50 22 -52 Q118 -50 198 -18 Q236 -4 246 0 Q236 4 198 18 Q118 50 22 52 Q-78 50 -148 30 Q-184 16 -214 0 Z"
    : body.key === "fighter"
      ? "M-228 0 L-180 -16 L-112 -38 L32 -46 L146 -24 L246 0 L146 24 L32 46 L-112 38 L-180 16 Z"
      : "M-202 0 Q-168 -20 -130 -28 Q-44 -46 62 -42 Q146 -34 214 -10 Q232 -4 238 0 Q232 4 214 10 Q146 34 62 42 Q-44 46 -130 28 Q-168 20 -202 0 Z";

  const dorsalPath = body.key === "fighter"
    ? "M-160 -6 L-22 -18 L118 -10 L182 -2 L84 12 L-70 12 Z"
    : "M-164 -8 Q-80 -22 48 -18 Q118 -14 186 -4 Q134 6 50 14 Q-56 18 -164 8 Z";

  const canopyPath = body.key === "airliner"
    ? "M12 -24 Q72 -44 138 -30 Q154 -24 168 -10 Q114 -2 12 -4 Z"
    : body.key === "fighter"
      ? "M-12 -20 Q42 -54 122 -24 Q88 -2 -8 -2 Z"
      : "M0 -20 Q58 -38 112 -22 Q126 -14 138 -6 Q92 -2 0 -2 Z";

  const intakePath = body.key === "fighter"
    ? `
      <path d="M-22 -14 L18 -20 L26 -8 L-8 -4 Z" fill="${palette.deeper}" opacity="0.9"></path>
      <path d="M-22 14 L18 20 L26 8 L-8 4 Z" fill="${palette.deeper}" opacity="0.9"></path>
    `
    : `
      <path d="M-18 -10 L8 -12 L12 -4 L-8 -2 Z" fill="${palette.deeper}" opacity="0.82"></path>
      <path d="M-18 10 L8 12 L12 4 L-8 2 Z" fill="${palette.deeper}" opacity="0.82"></path>
    `;

  const verticalFin = body.key === "fighter"
    ? `
      <path d="M-140 -4 L-182 -100 L-126 -34 Z" fill="${modeWingFill}" stroke="${modeStroke}" stroke-width="4"></path>
      <path d="M-116 4 L-166 78 L-106 28 Z" fill="${modeUndersideFill}" stroke="${modeStroke}" stroke-width="2"></path>
    `
    : `
      <path d="M-150 -4 L-178 -78 L-132 -30 Z" fill="${modeWingFill}" stroke="${modeStroke}" stroke-width="4"></path>
      <path d="M-126 4 L-166 58 L-112 22 Z" fill="${modeUndersideFill}" stroke="${modeStroke}" stroke-width="2"></path>
    `;

  const wingSets = {
    straight: {
      upper: "M-54 -8 L36 -116 L188 -96 L66 -8 Z",
      lower: "M-54 8 L36 116 L188 96 L66 8 Z",
      upperInner: "M-6 -8 L62 -86 L150 -72 L70 -8 Z",
      lowerInner: "M-6 8 L62 86 L150 72 L70 8 Z"
    },
    swept: {
      upper: "M-30 -8 L104 -124 L208 -76 L56 -4 Z",
      lower: "M-30 8 L104 124 L208 76 L56 4 Z",
      upperInner: "M18 -8 L104 -76 L170 -44 L72 -4 Z",
      lowerInner: "M18 8 L104 76 L170 44 L72 4 Z"
    },
    delta: {
      upper: "M-82 -8 L128 -142 L228 -14 L10 -2 Z",
      lower: "M-82 8 L128 142 L228 14 L10 2 Z",
      upperInner: "M6 -8 L106 -94 L176 -24 L34 -2 Z",
      lowerInner: "M6 8 L106 94 L176 24 L34 2 Z"
    },
    highAspect: {
      upper: "M-94 -8 L0 -138 L220 -120 L36 -6 Z",
      lower: "M-94 8 L0 138 L220 120 L36 6 Z",
      upperInner: "M-26 -8 L50 -90 L176 -82 L32 -6 Z",
      lowerInner: "M-26 8 L50 90 L176 82 L32 6 Z"
    }
  };

  const wingShape = wingSets[wing.key];
  const wingSurface = `
    <g transform="translate(${depthX}, ${depthY})" opacity="0.72">
      <path d="${wingShape.upper}" fill="${rgbString(palette.deeper, 0.72)}" stroke="${rgbString("#020812", 0.32)}" stroke-width="3"></path>
      <path d="${wingShape.lower}" fill="${rgbString(palette.dark, 0.82)}" stroke="${rgbString("#020812", 0.28)}" stroke-width="2.5"></path>
    </g>
    <path d="${wingShape.upper}" fill="${modeWingFill}" stroke="${modeStroke}" stroke-width="4"></path>
    <path d="${wingShape.lower}" fill="${modeUndersideFill}" stroke="${modeStroke}" stroke-width="3"></path>
    <path d="${wingShape.upperInner}" fill="${rgbString(palette.highlight, 0.24)}"></path>
    <path d="${wingShape.lowerInner}" fill="${rgbString(color.accent, 0.12)}"></path>
    <path d="M-6 -2 L148 -72" stroke="${rgbString("#ffffff", 0.22)}" stroke-width="3" stroke-linecap="round"></path>
    <path d="M-6 2 L148 72" stroke="${rgbString(color.accent, 0.16)}" stroke-width="3" stroke-linecap="round"></path>
  `;

  const tailWing = body.key === "fighter"
    ? `
      <g transform="translate(${depthX}, ${depthY})" opacity="0.62">
        <path d="M-168 -12 L-230 -74 L-154 -30 L-118 -12 Z" fill="${rgbString(palette.deeper, 0.78)}"></path>
        <path d="M-168 12 L-230 74 L-154 30 L-118 12 Z" fill="${rgbString(palette.dark, 0.84)}"></path>
      </g>
      <path d="M-168 -12 L-230 -74 L-154 -30 L-118 -12 Z" fill="${modeWingFill}" stroke="${modeStroke}" stroke-width="3"></path>
      <path d="M-168 12 L-230 74 L-154 30 L-118 12 Z" fill="${modeUndersideFill}" stroke="${modeStroke}" stroke-width="2.5"></path>
    `
    : `
      <g transform="translate(${depthX}, ${depthY})" opacity="0.62">
        <path d="M-144 -10 L-204 -52 L-138 -24 L-98 -10 Z" fill="${rgbString(palette.deeper, 0.78)}"></path>
        <path d="M-144 10 L-204 52 L-138 24 L-98 10 Z" fill="${rgbString(palette.dark, 0.84)}"></path>
      </g>
      <path d="M-144 -10 L-204 -52 L-138 -24 L-98 -10 Z" fill="${modeWingFill}" stroke="${modeStroke}" stroke-width="3"></path>
      <path d="M-144 10 L-204 52 L-138 24 L-98 10 Z" fill="${modeUndersideFill}" stroke="${modeStroke}" stroke-width="2.5"></path>
    `;

  let engineMarkup = "";
  let exhaustNodes = "";
  if (engine.key === "jet") {
    engineMarkup = `
      <g>
        <path d="M16 -38 L62 -30 L52 -10 L8 -18 Z" fill="${palette.deeper}" stroke="${palette.edge}" stroke-width="3"></path>
        <path d="M16 38 L62 30 L52 10 L8 18 Z" fill="${palette.deeper}" stroke="${palette.edge}" stroke-width="3"></path>
        <ellipse cx="58" cy="-22" rx="14" ry="8" fill="${rgbString("#ffffff", 0.22)}"></ellipse>
        <ellipse cx="58" cy="22" rx="14" ry="8" fill="${rgbString("#ffffff", 0.22)}"></ellipse>
      </g>
    `;
    exhaustNodes = `
      ${[-1, 1].map((side) => `
        <g transform="translate(-214, ${side * 10})">
          <path d="M0 0 L-72 ${side * 12} L-22 ${side * 4} Z" fill="url(#${prefix}-burner)" opacity="${isPreviewScale ? "0.92" : "0.74"}">
            <animate attributeName="d" dur="0.3s" repeatCount="indefinite"
              values="M0 0 L-72 ${side * 12} L-22 ${side * 4} Z;
                      M0 0 L-96 ${side * 18} L-28 ${side * 6} Z;
                      M0 0 L-72 ${side * 12} L-22 ${side * 4} Z"></animate>
          </path>
        </g>
      `).join("")}
    `;
  } else if (engine.key === "twin") {
    engineMarkup = `
      <g>
        <path d="M6 -42 L58 -34 L48 -12 L2 -20 Z" fill="${palette.deeper}" stroke="${palette.edge}" stroke-width="3"></path>
        <path d="M6 42 L58 34 L48 12 L2 20 Z" fill="${palette.deeper}" stroke="${palette.edge}" stroke-width="3"></path>
        <ellipse cx="52" cy="-24" rx="14" ry="8" fill="${rgbString("#ffffff", 0.18)}"></ellipse>
        <ellipse cx="52" cy="24" rx="14" ry="8" fill="${rgbString("#ffffff", 0.18)}"></ellipse>
        <ellipse cx="18" cy="0" rx="16" ry="10" fill="${rgbString("#ffffff", 0.14)}"></ellipse>
      </g>
    `;
    exhaustNodes = `
      <g transform="translate(-204, 0)">
        <path d="M0 -8 L-54 -18 L-26 -4 Z" fill="url(#${prefix}-burner)" opacity="${isPreviewScale ? "0.9" : "0.72"}">
          <animate attributeName="d" dur="0.24s" repeatCount="indefinite"
            values="M0 -8 L-54 -18 L-26 -4 Z; M0 -8 L-72 -24 L-28 -4 Z; M0 -8 L-54 -18 L-26 -4 Z"></animate>
        </path>
        <path d="M0 8 L-54 18 L-26 4 Z" fill="url(#${prefix}-burner)" opacity="${isPreviewScale ? "0.84" : "0.66"}">
          <animate attributeName="d" dur="0.26s" repeatCount="indefinite"
            values="M0 8 L-54 18 L-26 4 Z; M0 8 L-70 22 L-28 4 Z; M0 8 L-54 18 L-26 4 Z"></animate>
        </path>
      </g>
    `;
  } else if (engine.key === "quad") {
    engineMarkup = `
      <g>
        ${[-1, 1].map((side) => `
          ${[-1, 1].map((vertical) => `
            <g transform="translate(${34 + side * 54}, ${vertical * 56})">
              <circle r="19" fill="${palette.deeper}" stroke="${palette.edge}" stroke-width="3"></circle>
              <circle r="9" fill="${rgbString(color.accent, 0.24)}"></circle>
              <g>
                <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="0.3s" repeatCount="indefinite"></animateTransform>
                <line x1="-22" y1="0" x2="22" y2="0" stroke="${palette.highlight}" stroke-width="3" stroke-linecap="round"></line>
                <line x1="0" y1="-22" x2="0" y2="22" stroke="${palette.highlight}" stroke-width="3" stroke-linecap="round"></line>
              </g>
            </g>
          `).join("")}
        `).join("")}
      </g>
    `;
  }

  const propeller = isProp
    ? `
      <g transform="translate(216,0)">
        <circle r="16" fill="${palette.deeper}" stroke="${palette.edge}" stroke-width="3"></circle>
        <circle r="6" fill="${palette.highlight}"></circle>
        <g opacity="0.96">
          <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="0.24s" repeatCount="indefinite"></animateTransform>
          <ellipse cx="0" cy="-34" rx="6" ry="34" fill="${rgbString(color.accent, 0.78)}"></ellipse>
          <ellipse cx="-34" cy="0" rx="34" ry="6" fill="${rgbString(color.accent, 0.78)}"></ellipse>
        </g>
      </g>
    `
    : "";

  const noseDetails = body.key === "fighter"
    ? `
      <path d="M156 -4 L246 0 L156 4 Z" fill="${rgbString("#ffffff", 0.22)}"></path>
      <circle cx="132" cy="0" r="5" fill="${palette.highlight}"></circle>
    `
    : `
      <path d="M150 -4 L232 -2 L232 2 L150 4 Z" fill="${rgbString("#ffffff", 0.18)}"></path>
      <ellipse cx="122" cy="0" rx="12" ry="4" fill="${rgbString("#ffffff", 0.14)}"></ellipse>
    `;

  return `
    ${defs}
    <g transform="translate(${centerX}, ${centerY}) scale(${scale})"${clipAttr}>
      <ellipse cx="0" cy="0" rx="260" ry="140" fill="url(#${prefix}-pulse)" opacity="${auraOpacity * 0.26}"></ellipse>
      <g filter="url(#${prefix}-shadow)" opacity="${modeOpacity}">
        <g filter="url(#${prefix}-glow)">
          ${exhaustNodes}
          ${wingSurface}
          ${tailWing}
          <g transform="translate(${depthX}, ${depthY})" opacity="0.68">
            <path d="${bodyPath}" fill="${rgbString(palette.deeper, 0.88)}" stroke="${rgbString("#020812", 0.34)}" stroke-width="4"></path>
          </g>
          ${verticalFin}
          ${engineMarkup}
          <path d="${bodyPath}" fill="${modeMetalFill}" stroke="${modeStroke}" stroke-width="5"></path>
          <path d="${bodyPath}" fill="${modeUndersideFill}" opacity="0.18"></path>
          <path d="${dorsalPath}" fill="${rgbString("#ffffff", 0.16)}" opacity="0.72"></path>
          <path d="${canopyPath}" fill="${isPreviewScale && !isSideMode && !isDepthMode && !isShadowMode ? `url(#${prefix}-canopy)` : rgbString("#112544", 0.78)}" stroke="${isPreviewScale && !isSideMode && !isDepthMode && !isShadowMode ? rgbString("#ffffff", 0.18) : modeStroke}" stroke-width="2"></path>
          ${intakePath}
          <path d="M-182 0 Q-96 -16 96 -8 Q164 -4 208 0" stroke="${rgbString("#ffffff", 0.18)}" stroke-width="3" stroke-linecap="round"></path>
          <path d="M-92 -4 L44 -8" stroke="${rgbString(color.accent, 0.28)}" stroke-width="2" stroke-linecap="round"></path>
          <path d="M-112 12 L20 6" stroke="${rgbString("#ffffff", 0.12)}" stroke-width="2" stroke-linecap="round"></path>
          <path d="M-122 -18 L-42 -12" stroke="${rgbString(color.accent, 0.22)}" stroke-width="2" stroke-linecap="round"></path>
          <path d="M-12 0 L118 0" stroke="url(#${prefix}-energy)" stroke-width="4" stroke-linecap="round"></path>
          <circle cx="22" cy="0" r="4" fill="${palette.highlight}"></circle>
          <circle cx="-26" cy="0" r="5" fill="${rgbString("#ffffff", 0.18)}"></circle>
          ${noseDetails}
          ${propeller}
        </g>
      </g>
    </g>
  `;
}

function syncPlanePreview() {
  dom.previewShadowGroup.innerHTML = buildPlaneSVGMarkup("previewShadow");
  dom.previewDepthGroup.innerHTML = buildPlaneSVGMarkup("previewDepth");
  dom.previewFarSideGroup.innerHTML = buildPlaneSVGMarkup("previewFarSide");
  dom.previewNearSideGroup.innerHTML = buildPlaneSVGMarkup("previewNearSide");
  dom.previewGroup.innerHTML = buildPlaneSVGMarkup("preview");
  dom.flightGroup.innerHTML = buildPlaneSVGMarkup("flight");
  updatePreviewTheme();
}

function updatePreviewTheme() {
  const color = getOption("color", state.selections.color);
  const palette = getCraftPalette(color);

  dom.aircraftStage.style.setProperty("--craft-accent", rgbString(color.accent, 0.36));
  dom.aircraftStage.style.setProperty("--craft-accent-soft", rgbString(color.value, 0.18));
  dom.flightPlane.style.filter =
    `drop-shadow(0 14px 18px rgba(7, 15, 29, 0.4)) drop-shadow(0 0 20px ${palette.glow})`;
  applyPreviewRotation();
}

function applyPreviewRotation() {
  const { rotationX, rotationY, rotationZ } = state.preview3D;
  const glareX = clamp(50 + rotationY * 0.45, 18, 82);
  const glareY = clamp(30 + rotationX * 0.58, 12, 78);
  const depthShiftX = clamp(rotationY * 0.48, -34, 34);
  const depthShiftY = clamp(12 + (rotationX + 18) * 0.28, 4, 34);
  const nearBias = rotationY >= 0 ? 1 : -1;
  const nearSideShiftX = clamp(rotationY * 0.42 + nearBias * 8, -30, 30);
  const nearSideShiftY = clamp(8 + (rotationX + 18) * 0.2, 2, 18);
  const nearSideScale = 1.008 + Math.abs(rotationY) / 340;
  const nearSideOpacity = clamp(0.58 + Math.abs(rotationY) / 130 + Math.max(rotationX, -6) / 240, 0.58, 0.96);
  const farSideShiftX = clamp(rotationY * 0.18 - nearBias * 4, -18, 18);
  const farSideShiftY = clamp(6 + (rotationX + 18) * 0.14, 2, 14);
  const farSideScale = 1 + Math.abs(rotationY) / 760;
  const farSideOpacity = clamp(0.18 + Math.abs(rotationY) / 300, 0.18, 0.44);
  const shadowShiftX = clamp(-rotationY * 0.9, -54, 54);
  const shadowShiftY = clamp(30 + (18 - rotationX) * 0.36, 18, 52);
  const shadowScaleX = 1.02 + Math.abs(rotationY) / 220;
  const shadowScaleY = 0.82 + Math.max(rotationX, -30) / 180;
  const shadowOpacity = clamp(0.22 + Math.abs(rotationY) / 220 + Math.max(rotationX, 0) / 220, 0.2, 0.52);

  dom.aircraftStage.style.setProperty("--tilt-x", `${rotationX}deg`);
  dom.aircraftStage.style.setProperty("--tilt-y", `${rotationY}deg`);
  dom.aircraftStage.style.setProperty("--tilt-z", `${rotationZ}deg`);
  dom.aircraftStage.style.setProperty("--glare-x", `${glareX}%`);
  dom.aircraftStage.style.setProperty("--glare-y", `${glareY}%`);
  dom.aircraftStage.style.setProperty("--depth-shift-x", `${depthShiftX}px`);
  dom.aircraftStage.style.setProperty("--depth-shift-y", `${depthShiftY}px`);
  dom.aircraftStage.style.setProperty("--near-side-shift-x", `${nearSideShiftX}px`);
  dom.aircraftStage.style.setProperty("--near-side-shift-y", `${nearSideShiftY}px`);
  dom.aircraftStage.style.setProperty("--near-side-scale", `${nearSideScale}`);
  dom.aircraftStage.style.setProperty("--near-side-opacity", `${nearSideOpacity}`);
  dom.aircraftStage.style.setProperty("--far-side-shift-x", `${farSideShiftX}px`);
  dom.aircraftStage.style.setProperty("--far-side-shift-y", `${farSideShiftY}px`);
  dom.aircraftStage.style.setProperty("--far-side-scale", `${farSideScale}`);
  dom.aircraftStage.style.setProperty("--far-side-opacity", `${farSideOpacity}`);
  dom.aircraftStage.style.setProperty("--shadow-shift-x", `${shadowShiftX}px`);
  dom.aircraftStage.style.setProperty("--shadow-shift-y", `${shadowShiftY}px`);
  dom.aircraftStage.style.setProperty("--shadow-scale-x", `${shadowScaleX}`);
  dom.aircraftStage.style.setProperty("--shadow-scale-y", `${shadowScaleY}`);
  dom.aircraftStage.style.setProperty("--shadow-opacity", `${shadowOpacity}`);
}

function resetPreviewRotation() {
  state.preview3D.rotationX = -18;
  state.preview3D.rotationY = 26;
  state.preview3D.rotationZ = -4;
  applyPreviewRotation();
}

function initializePreviewInteraction() {
  dom.aircraftStage.addEventListener("pointerdown", (event) => {
    state.preview3D.dragging = true;
    state.preview3D.pointerId = event.pointerId;
    state.preview3D.lastX = event.clientX;
    state.preview3D.lastY = event.clientY;
    dom.aircraftStage.style.cursor = "grabbing";
    dom.aircraftStage.classList.add("dragging");
    event.preventDefault();
  });

  window.addEventListener("pointermove", (event) => {
    if (!state.preview3D.dragging || event.pointerId !== state.preview3D.pointerId) {
      return;
    }

    const deltaX = event.clientX - state.preview3D.lastX;
    const deltaY = event.clientY - state.preview3D.lastY;

    state.preview3D.lastX = event.clientX;
    state.preview3D.lastY = event.clientY;
    state.preview3D.rotationY = clamp(state.preview3D.rotationY + deltaX * 0.28, -72, 72);
    state.preview3D.rotationX = clamp(state.preview3D.rotationX - deltaY * 0.24, -58, 48);
    state.preview3D.rotationZ = clamp(-state.preview3D.rotationY * 0.12, -10, 10);
    applyPreviewRotation();
  });

  window.addEventListener("pointerup", (event) => {
    if (event.pointerId !== state.preview3D.pointerId) {
      return;
    }

    state.preview3D.dragging = false;
    state.preview3D.pointerId = null;
    dom.aircraftStage.style.cursor = "grab";
    dom.aircraftStage.classList.remove("dragging");
  });

  window.addEventListener("pointercancel", () => {
    state.preview3D.dragging = false;
    state.preview3D.pointerId = null;
    dom.aircraftStage.style.cursor = "grab";
    dom.aircraftStage.classList.remove("dragging");
  });

  dom.aircraftStage.addEventListener("dblclick", resetPreviewRotation);
}

function refreshOptionStates() {
  document.querySelectorAll(".option-btn").forEach((button) => {
    const { group, key } = button.dataset;
    button.classList.toggle("active", state.selections[group] === key);
  });

  document.querySelectorAll(".trajectory-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.trajectory === state.activeTrajectory);
  });
}

function updateAllViews() {
  calculateStats();
  syncPlanePreview();
  renderStats();
  renderScience();
  refreshOptionStates();
  updateFlightStatusText();
  updateGameOverlayText();
}

function updateFlightStatusText() {
  const trajectory = configData.trajectories.find((item) => item.key === state.activeTrajectory);
  dom.flightModeLabel.textContent = `轨迹模式：${trajectory.label}`;
  dom.flightHint.textContent = trajectory.hint;
}

function resetFlightAnimation() {
  if (state.flightTimeout) {
    clearTimeout(state.flightTimeout);
    state.flightTimeout = null;
  }

  dom.flightPlane.className = "flight-plane";
  dom.flightPlane.style.transform = "";
  dom.speedLines.classList.remove("active");
}

function startFlightAnimation() {
  resetFlightAnimation();
  const trajectory = configData.trajectories.find((item) => item.key === state.activeTrajectory);
  dom.flightPlane.classList.add(trajectory.cssClass);
  dom.flightHint.textContent = trajectory.hint;
  dom.flightModeLabel.textContent = `轨迹模式：${trajectory.label}`;

  if (trajectory.key === "dive") {
    dom.speedLines.classList.add("active");
  }

  state.flightTimeout = window.setTimeout(() => {
    if (trajectory.key === "dive") {
      dom.speedLines.classList.remove("active");
    }
  }, 4200);
}

function getGameProfile() {
  const { speed, stability, fuelEfficiency, maneuverability } = state.stats;
  const velocityScale = 170 + speed * 0.9;
  const inputResponse = 0.18 + maneuverability / 280;
  const smoothing = 0.06 + stability / 900;
  const fuelDrain = 5.4 - fuelEfficiency / 30;
  const hitPadding = 12 + stability / 7;

  return {
    velocityScale,
    inputResponse,
    smoothing,
    fuelDrain,
    hitPadding
  };
}

function syncGameProfile() {
  game.profile = getGameProfile();
}

function updateGameHud() {
  dom.distanceValue.textContent = `${Math.floor(game.distance)} m`;
  dom.fuelValue.textContent = `${Math.max(0, Math.round(game.fuel))}%`;
  dom.collisionValue.textContent = String(game.collisions);
  dom.gameStateValue.textContent = game.running ? "飞行中" : game.result ? "已结束" : "待命";
}

function updateGameOverlayText() {
  const { speed, stability, fuelEfficiency, maneuverability } = state.stats;
  dom.overlayText.textContent =
    `当前设计速度 ${speed}、稳定性 ${stability}、燃油效率 ${fuelEfficiency}、机动性 ${maneuverability}。` +
    ` 现在的挑战模式为持续生存，只有碰撞障碍时才会结束。速度越高越刺激，稳定性越高判定越宽松，燃油效率越高越省油，机动性越高操控越灵敏。`;
}

function getObstacleTypes() {
  return [
    { type: "云层", color: "rgba(255,255,255,0.82)", width: 82, height: 54 },
    { type: "雷暴云", color: "rgba(107,118,164,0.95)", width: 86, height: 66 },
    { type: "气流乱流", color: "rgba(145, 255, 225, 0.55)", width: 62, height: 110 },
    { type: "高山", color: "rgba(76, 88, 121, 0.95)", width: 96, height: 160 },
    { type: "热气球", color: "rgba(255, 195, 98, 0.95)", width: 64, height: 88 }
  ];
}

function spawnObstacle() {
  const types = getObstacleTypes();
  const choice = types[Math.floor(Math.random() * types.length)];
  const yBase = choice.type === "高山"
    ? dom.gameCanvas.height - choice.height / 2
    : 48 + Math.random() * (dom.gameCanvas.height - 100);

  game.obstacles.push({
    ...choice,
    x: dom.gameCanvas.width + choice.width,
    y: yBase,
    hit: false
  });
}

function resetGameState() {
  game.running = false;
  game.distance = 0;
  game.fuel = 100;
  game.collisions = 0;
  game.player.y = GAME_DEFAULT_Y;
  game.player.targetY = GAME_DEFAULT_Y;
  game.player.velocityY = 0;
  game.obstacles = [];
  game.lastTimestamp = 0;
  game.spawnTimer = 0;
  game.lastCollisionType = "";
  syncGameProfile();
  game.result = null;
  resetControlKeys();
  updateGameHud();
}

function showOverlay(title, text, buttonLabel) {
  const heading = dom.overlay.querySelector("h3");
  heading.textContent = title;
  dom.overlayText.textContent = text;
  dom.overlayActionBtn.textContent = buttonLabel;
  dom.overlay.classList.remove("hidden");
}

function hideOverlay() {
  dom.overlay.classList.add("hidden");
}

function startChallenge() {
  stopGameLoop();
  resetGameState();
  hideOverlay();
  game.running = true;
  updateGameHud();
  game.animationId = requestAnimationFrame(gameLoop);
}

function restartChallenge() {
  stopGameLoop();
  resetGameState();
  drawGameScene();
  showOverlay("云层穿越挑战", "重新校准完成。点击按钮再次挑战，并观察你的飞机配置是否更适合当前任务。", "再次起飞");
}

function endChallenge(success) {
  game.running = false;
  stopGameLoop();
  resetControlKeys();
  updateGameHud();
  game.result = buildResult(success);
  renderResult(game.result);

  const title = success ? "挑战成功" : "挑战结束";
  const text = success
    ? `你成功穿越云层，飞行距离达到 ${Math.floor(game.distance)} 米。最终评分 ${game.result.finalScore} 分，评价为「${game.result.rank}」。`
    : `本次飞行在 ${Math.floor(game.distance)} 米时与「${game.lastCollisionType || "障碍物"}」发生碰撞而结束。你可以调整机体设计后再次尝试，当前评分 ${game.result.finalScore} 分。`;
  showOverlay(title, text, success ? "再飞一次" : "重新设计后再试");
}

function buildResult(success) {
  const distanceScore = clamp(Math.round(game.distance / 10), 0, 100);
  const fuelScore = clamp(Math.round(game.fuel), 0, 100);
  const stabilityBonus = Math.round(state.stats.stability * 0.25);
  const collisionPenalty = game.collisions * 18;
  const finalScore = clamp(distanceScore + fuelScore + stabilityBonus - collisionPenalty, 0, 100);

  let rank = "需要重新优化设计";
  if (finalScore >= 90) rank = "王牌飞行设计师";
  else if (finalScore >= 70) rank = "优秀飞行工程师";
  else if (finalScore >= 50) rank = "合格试飞员";

  const evaluation = success
    ? "设计方案与飞行操控配合良好，成功完成云层穿越任务。"
    : "当前设计仍有优化空间，可从稳定性、机动性或燃油效率方向继续调整。";

  return {
    success,
    distance: Math.floor(game.distance),
    fuel: Math.max(0, Math.round(game.fuel)),
    collisions: game.collisions,
    stability: state.stats.stability,
    finalScore,
    rank,
    evaluation
  };
}

function renderResult(result) {
  dom.finalScoreValue.textContent = String(result.finalScore);
  dom.rankLabel.textContent = result.rank;
  dom.resultList.innerHTML = [
    { label: "飞行距离", value: `${result.distance} m` },
    { label: "剩余燃油", value: `${result.fuel}%` },
    { label: "碰撞次数", value: `${result.collisions}` },
    { label: "飞机稳定性", value: `${result.stability}` },
    { label: "任务评价", value: result.evaluation },
    { label: "结果状态", value: result.success ? "通关成功" : "未完成挑战" }
  ]
    .map(
      (item) => `
        <div class="result-item">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
        </div>
      `
    )
    .join("");
}

function drawBackgroundLayers(ctx) {
  const { width, height } = dom.gameCanvas;

  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#9dd8ff");
  gradient.addColorStop(0.56, "#4b85e8");
  gradient.addColorStop(1, "#102040");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255,255,255,0.12)";
  for (let i = 0; i < 4; i += 1) {
    const x = ((Date.now() / 38) + i * 260) % (width + 220) - 220;
    const y = 50 + i * 50;
    drawCloud(ctx, x, y, 1.1 - i * 0.12, "rgba(255,255,255,0.16)");
  }

  ctx.fillStyle = "#152541";
  ctx.fillRect(0, height - 42, width, 42);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  for (let i = 0; i < width; i += 64) {
    ctx.fillRect(i + 12, height - 24, 30, 4);
  }
}

function drawCloud(ctx, x, y, scale, fillStyle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  ctx.arc(20, 30, 18, 0, Math.PI * 2);
  ctx.arc(50, 20, 22, 0, Math.PI * 2);
  ctx.arc(80, 30, 18, 0, Math.PI * 2);
  ctx.arc(50, 36, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawObstacle(ctx, obstacle) {
  ctx.save();
  ctx.translate(obstacle.x, obstacle.y);

  switch (obstacle.type) {
    case "云层":
      drawCloud(ctx, -40, -24, 0.9, obstacle.color);
      break;
    case "雷暴云":
      drawCloud(ctx, -42, -28, 1, obstacle.color);
      ctx.fillStyle = "#ffd35d";
      ctx.beginPath();
      ctx.moveTo(10, 12);
      ctx.lineTo(-4, 42);
      ctx.lineTo(12, 38);
      ctx.lineTo(0, 68);
      ctx.lineTo(28, 28);
      ctx.lineTo(12, 32);
      ctx.closePath();
      ctx.fill();
      break;
    case "气流乱流":
      ctx.strokeStyle = obstacle.color;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(-22, -34 + i * 26);
        ctx.bezierCurveTo(8, -52 + i * 24, 22, -10 + i * 24, 40, -28 + i * 24);
        ctx.stroke();
      }
      break;
    case "高山":
      ctx.fillStyle = obstacle.color;
      ctx.beginPath();
      ctx.moveTo(-48, 80);
      ctx.lineTo(0, -80);
      ctx.lineTo(48, 80);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#dfe8ff";
      ctx.beginPath();
      ctx.moveTo(-10, -28);
      ctx.lineTo(0, -80);
      ctx.lineTo(12, -28);
      ctx.closePath();
      ctx.fill();
      break;
    case "热气球":
      ctx.fillStyle = obstacle.color;
      ctx.beginPath();
      ctx.arc(0, -16, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fbe7b9";
      ctx.fillRect(-10, 20, 20, 18);
      ctx.strokeStyle = "#fbe7b9";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-12, 8);
      ctx.lineTo(-8, 20);
      ctx.moveTo(12, 8);
      ctx.lineTo(8, 20);
      ctx.stroke();
      break;
    default:
      break;
  }

  ctx.restore();
}

function drawPlaneOnCanvas(ctx, x, y, width, height) {
  const color = getOption("color", state.selections.color);
  const body = getOption("bodyType", state.selections.bodyType);
  const wing = getOption("wingType", state.selections.wingType);
  const engine = getOption("engineType", state.selections.engineType);
  const palette = getCraftPalette(color);
  const bob = Math.sin(performance.now() / 280) * 1.8;
  const wingSpread = wing.key === "delta" ? 0.74 : wing.key === "highAspect" ? 0.82 : wing.key === "swept" ? 0.7 : 0.62;
  const rearWingSpread = body.key === "fighter" ? 0.44 : 0.32;

  ctx.save();
  ctx.translate(x, y + bob);
  ctx.shadowColor = palette.glowStrong;
  ctx.shadowBlur = 14;

  if (body.key === "drone") {
    const droneGrad = ctx.createLinearGradient(-width * 0.3, -height * 0.2, width * 0.3, height * 0.24);
    droneGrad.addColorStop(0, palette.highlight);
    droneGrad.addColorStop(0.3, color.value);
    droneGrad.addColorStop(1, palette.dark);
    ctx.fillStyle = droneGrad;
    ctx.strokeStyle = palette.edge;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-width * 0.28, -height * 0.2, width * 0.56, height * 0.4, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.roundRect(-width * 0.1, -height * 0.08, width * 0.28, height * 0.14, 10);
    ctx.fill();

    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy]) => {
      const rx = dx * width * 0.38;
      const ry = dy * height * 0.42;
      ctx.beginPath();
      ctx.moveTo(dx * width * 0.18, dy * height * 0.14);
      ctx.lineTo(rx, ry);
      ctx.strokeStyle = palette.edge;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, ry, 16, 0, Math.PI * 2);
      ctx.fillStyle = palette.deeper;
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rx - 20, ry);
      ctx.lineTo(rx + 20, ry);
      ctx.moveTo(rx, ry - 20);
      ctx.lineTo(rx, ry + 20);
      ctx.strokeStyle = palette.highlight;
      ctx.stroke();
    });
  } else {
    const metalGrad = ctx.createLinearGradient(-width * 0.46, -height * 0.22, width * 0.56, height * 0.28);
    metalGrad.addColorStop(0, palette.highlight);
    metalGrad.addColorStop(0.22, color.value);
    metalGrad.addColorStop(0.68, palette.panel);
    metalGrad.addColorStop(1, palette.dark);

    const wingGrad = ctx.createLinearGradient(-width * 0.08, -height * wingSpread, width * 0.48, 0);
    wingGrad.addColorStop(0, palette.highlight);
    wingGrad.addColorStop(0.4, color.value);
    wingGrad.addColorStop(1, palette.wingShadow);

    ctx.fillStyle = wingGrad;
    ctx.strokeStyle = palette.edge;
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(-width * 0.1, -height * 0.06);
    ctx.lineTo(width * 0.18, -height * wingSpread);
    ctx.lineTo(width * 0.52, -height * (wingSpread * 0.64));
    ctx.lineTo(width * 0.08, -height * 0.04);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-width * 0.1, height * 0.06);
    ctx.lineTo(width * 0.18, height * wingSpread);
    ctx.lineTo(width * 0.52, height * (wingSpread * 0.64));
    ctx.lineTo(width * 0.08, height * 0.04);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = wing.key === "delta" ? metalGrad : palette.panel;
    ctx.beginPath();
    ctx.moveTo(-width * 0.32, -height * 0.1);
    ctx.lineTo(-width * 0.52, -height * rearWingSpread);
    ctx.lineTo(-width * 0.24, -height * 0.16);
    ctx.lineTo(-width * 0.08, -height * 0.06);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-width * 0.32, height * 0.1);
    ctx.lineTo(-width * 0.52, height * rearWingSpread);
    ctx.lineTo(-width * 0.24, height * 0.16);
    ctx.lineTo(-width * 0.08, height * 0.06);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = metalGrad;
    ctx.beginPath();
    ctx.moveTo(-width * 0.48, 0);
    ctx.quadraticCurveTo(-width * 0.2, -height * 0.28, width * 0.16, -height * 0.26);
    ctx.quadraticCurveTo(width * 0.42, -height * 0.2, width * 0.58, 0);
    ctx.quadraticCurveTo(width * 0.42, height * 0.2, width * 0.16, height * 0.26);
    ctx.quadraticCurveTo(-width * 0.2, height * 0.28, -width * 0.48, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath();
    ctx.moveTo(-width * 0.32, -height * 0.04);
    ctx.quadraticCurveTo(-width * 0.02, -height * 0.14, width * 0.34, -height * 0.04);
    ctx.lineTo(width * 0.06, height * 0.02);
    ctx.lineTo(-width * 0.22, height * 0.02);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = palette.deeper;
    ctx.beginPath();
    ctx.moveTo(-width * 0.04, -height * 0.18);
    ctx.quadraticCurveTo(width * 0.16, -height * 0.42, width * 0.36, -height * 0.18);
    ctx.quadraticCurveTo(width * 0.24, -height * 0.02, -width * 0.02, -height * 0.04);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(214, 246, 255, 0.38)";
    ctx.beginPath();
    ctx.moveTo(width * 0.02, -height * 0.18);
    ctx.quadraticCurveTo(width * 0.16, -height * 0.28, width * 0.26, -height * 0.16);
    ctx.quadraticCurveTo(width * 0.15, -height * 0.08, width * 0.02, -height * 0.08);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-width * 0.34, 0);
    ctx.quadraticCurveTo(-width * 0.02, -height * 0.12, width * 0.34, -height * 0.04);
    ctx.stroke();

    ctx.strokeStyle = rgbString(color.accent, 0.34);
    ctx.beginPath();
    ctx.moveTo(-width * 0.06, 0);
    ctx.lineTo(width * 0.26, 0);
    ctx.stroke();

    if (engine.key === "jet" || engine.key === "twin") {
      const flame = ctx.createLinearGradient(-width * 0.62, 0, -width * 0.24, 0);
      flame.addColorStop(0, "rgba(99, 217, 255, 0)");
      flame.addColorStop(0.3, rgbString(palette.burnerB, 0.86));
      flame.addColorStop(0.72, rgbString(palette.burnerA, 0.96));
      flame.addColorStop(1, rgbString(palette.burnerC, 0.12));
      ctx.fillStyle = flame;
      ctx.beginPath();
      ctx.moveTo(-width * 0.46, -height * 0.08);
      ctx.lineTo(-width * 0.78, -height * 0.16);
      ctx.lineTo(-width * 0.58, -height * 0.02);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-width * 0.46, height * 0.08);
      ctx.lineTo(-width * 0.78, height * 0.16);
      ctx.lineTo(-width * 0.58, height * 0.02);
      ctx.closePath();
      ctx.fill();
    }

    if (body.key === "propPlane" || engine.key === "propeller") {
      const spin = performance.now() / 35;
      ctx.save();
      ctx.translate(width * 0.58, 0);
      ctx.rotate(spin);
      ctx.strokeStyle = palette.highlight;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(0, 24);
      ctx.moveTo(-24, 0);
      ctx.lineTo(24, 0);
      ctx.stroke();
      ctx.restore();
    }
  }

  ctx.restore();
}

function getPlayerRect() {
  return {
    left: game.player.x - game.player.width * 0.32,
    right: game.player.x + game.player.width * 0.4,
    top: game.player.y - game.player.height * 0.32,
    bottom: game.player.y + game.player.height * 0.32
  };
}

function getObstacleRect(obstacle) {
  return {
    left: obstacle.x - obstacle.width * 0.45,
    right: obstacle.x + obstacle.width * 0.45,
    top: obstacle.y - obstacle.height * 0.45,
    bottom: obstacle.y + obstacle.height * 0.45
  };
}

function intersects(a, b, padding) {
  return !(
    a.right - padding < b.left ||
    a.left + padding > b.right ||
    a.bottom - padding < b.top ||
    a.top + padding > b.bottom
  );
}

function updateGameState(deltaSeconds) {
  if (game.keys.up) {
    game.player.targetY -= game.profile.velocityScale * game.profile.inputResponse * deltaSeconds;
  }
  if (game.keys.down) {
    game.player.targetY += game.profile.velocityScale * game.profile.inputResponse * deltaSeconds;
  }

  game.player.targetY = clamp(game.player.targetY, 42, dom.gameCanvas.height - 56);
  game.player.velocityY += (game.player.targetY - game.player.y) * game.profile.smoothing * 60 * deltaSeconds;
  game.player.velocityY *= 0.92;
  game.player.y += game.player.velocityY;
  game.player.y = clamp(game.player.y, 42, dom.gameCanvas.height - 56);

  game.distance += deltaSeconds * (state.stats.speed * 2.2 + 48);
  game.fuel = Math.max(0, game.fuel - deltaSeconds * game.profile.fuelDrain);
  game.spawnTimer += deltaSeconds;

  if (game.spawnTimer >= Math.max(0.42, 1.38 - state.stats.speed / 120)) {
    game.spawnTimer = 0;
    spawnObstacle();
  }

  game.obstacles.forEach((obstacle) => {
    obstacle.x -= deltaSeconds * (220 + state.stats.speed * 1.8);
  });

  game.obstacles = game.obstacles.filter((obstacle) => obstacle.x > -140);

  const playerRect = getPlayerRect();
  const collidedObstacle = game.obstacles.find(
    (obstacle) => !obstacle.hit && intersects(playerRect, getObstacleRect(obstacle), game.profile.hitPadding)
  );

  if (collidedObstacle) {
    collidedObstacle.hit = true;
    game.collisions += 1;
    game.lastCollisionType = collidedObstacle.type;
    game.fuel = Math.max(0, game.fuel - 10);
    endChallenge(false);
  }
}

function drawGameScene() {
  const ctx = game.ctx;
  ctx.clearRect(0, 0, dom.gameCanvas.width, dom.gameCanvas.height);
  drawBackgroundLayers(ctx);

  game.obstacles.forEach((obstacle) => drawObstacle(ctx, obstacle));
  drawPlaneOnCanvas(ctx, game.player.x, game.player.y, game.player.width, game.player.height);

  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(22, 22, 220, 18);
  ctx.fillStyle = "#7effb2";
  ctx.fillRect(22, 22, Math.max(0, game.fuel) * 2.2, 18);
  ctx.fillStyle = "#0d1c38";
  ctx.font = '12px "Orbitron", sans-serif';
  ctx.fillText("FUEL", 28, 35);
}

function gameLoop(timestamp) {
  if (!game.running) {
    drawGameScene();
    return;
  }

  if (!game.lastTimestamp) {
    game.lastTimestamp = timestamp;
  }

  const deltaSeconds = Math.min((timestamp - game.lastTimestamp) / 1000, 0.03);
  game.lastTimestamp = timestamp;

  updateGameState(deltaSeconds);
  drawGameScene();
  updateGameHud();

  if (game.running) {
    game.animationId = requestAnimationFrame(gameLoop);
  }
}

function handleOptionClick(event) {
  const button = event.target.closest(".option-btn");
  if (!button) {
    return;
  }

  const { group, key } = button.dataset;
  state.selections[group] = key;
  updateAllViews();
  syncGameProfile();
  drawGameScene();
}

function handleTrajectoryClick(event) {
  const button = event.target.closest(".trajectory-btn");
  if (!button) {
    return;
  }

  state.activeTrajectory = button.dataset.trajectory;
  refreshOptionStates();
  updateFlightStatusText();
}

function handleKeyboard(event, isPressed) {
  if (event.key === "ArrowUp") {
    event.preventDefault();
    game.keys.up = isPressed;
  }
  if (event.key === "ArrowDown") {
    event.preventDefault();
    game.keys.down = isPressed;
  }
}

function bindEvents() {
  document.body.addEventListener("click", (event) => {
    handleOptionClick(event);
    handleTrajectoryClick(event);
  });

  dom.startFlightBtn.addEventListener("click", startFlightAnimation);
  dom.resetFlightBtn.addEventListener("click", () => {
    resetFlightAnimation();
    dom.flightHint.textContent = "飞行动画已重置，可以重新选择轨迹再演示。";
  });

  dom.startChallengeBtn.addEventListener("click", () => {
    showOverlay("云层穿越挑战", "按键盘 ↑ ↓ 控制飞机上下移动。现在只有碰到障碍物时才会结束，未碰撞就可以一直飞行。", "进入挑战");
  });

  dom.restartChallengeBtn.addEventListener("click", restartChallenge);
  dom.overlayActionBtn.addEventListener("click", startChallenge);

  window.addEventListener("keydown", (event) => handleKeyboard(event, true));
  window.addEventListener("keyup", (event) => handleKeyboard(event, false));
}

function initializeResultPanel() {
  renderResult({
    success: false,
    distance: 0,
    fuel: 100,
    collisions: 0,
    stability: 0,
    finalScore: 0,
    rank: "等待挑战开始",
    evaluation: "完成一次飞行挑战后，这里会生成评分与任务评价。"
  });
}

function initialize() {
  buildOptions();
  buildTrajectoryOptions();
  updateAllViews();
  syncGameProfile();
  resetPreviewRotation();
  resetFlightAnimation();
  resetGameState();
  initializeResultPanel();
  bindEvents();
  initializePreviewInteraction();
  drawGameScene();
}

initialize();
