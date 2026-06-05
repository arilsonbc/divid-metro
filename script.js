const GOAL = 1_000_000_000;
const MONTH_BATCH_SIZE = 12;
const FIXED_SETTINGS = {
  initialDebt: 3548,
  monthlyPayment: 0,
  monthlyRate: 0.14,
  months: 150,
  startDate: new Date(2025, 4, 3),
};
const MUSK_NET_WORTH_USD = 835_000_000_000;
const USD_BRL_RATE = 5.0228;
const MUSK_NET_WORTH_BRL = MUSK_NET_WORTH_USD * USD_BRL_RATE;
const EQUIVALENCE_ITEMS = [
  {
    name: "iPhone 15",
    price: 4999,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Apple%20iPhone%2015.jpg?width=700",
    source: "https://commons.wikimedia.org/wiki/File:Apple_iPhone_15.jpg",
    unit: "iPhones 15",
  },
  {
    name: "PlayStation 5",
    price: 3799,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/PlayStation%205%20and%20DualSense%20with%20transparent%20background.png?width=700",
    source:
      "https://commons.wikimedia.org/wiki/File:PlayStation_5_and_DualSense_with_transparent_background.png",
    unit: "PlayStations 5",
  },
  {
    name: "Honda Biz",
    price: 15000,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Honda%20BIZ%20flex%2012%202013%20MGF%2001.jpg?width=700",
    source: "https://commons.wikimedia.org/wiki/File:Honda_BIZ_flex_12_2013_MGF_01.jpg",
    unit: "Honda Biz",
  },
  {
    name: "MacBook Air",
    price: 10999,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/MacBook%20Air%20black.jpg?width=700",
    source: "https://commons.wikimedia.org/wiki/File:MacBook_Air_black.jpg",
    unit: "MacBooks Air",
  },
];
const SNAPSHOT_PHRASES = [
  "O roxinho acordou capitalista hoje.",
  "Ale parcelou a paz interior.",
  "A dívida está fazendo cardio financeiro.",
  "Hoje o juros veio de terno.",
  "Serasa olhando e pensando: esse tem potencial.",
];
const TIMELINE_MILESTONES = [
  { label: "R$ 10 mil", value: 10000 },
  { label: "R$ 100 mil", value: 100000 },
  { label: "R$ 1 milhão", value: 1000000 },
  { label: "R$ 10 milhões", value: 10000000 },
  { label: "R$ 1 bilhão", value: GOAL },
];
const ACHIEVEMENTS = [
  {
    title: "Primeiro boleto chorado",
    threshold: 5000,
    icon: "💸",
    description: "A dívida já passou do ponto em que a fatura começa a olhar de volta.",
  },
  {
    title: "Assinatura do susto",
    threshold: 10000,
    icon: "🧾",
    description: "A mensalidade do arrependimento foi ativada com sucesso.",
  },
  {
    title: "Pix mental recusado",
    threshold: 20000,
    icon: "📲",
    description: "Nem o pensamento positivo compensou o rotativo.",
  },
  {
    title: "Virou reforma de banheiro",
    threshold: 35000,
    icon: "🛁",
    description: "Já dava para discutir porcelanato e se arrepender em outro cômodo.",
  },
  {
    title: "Fatura com trilha sonora",
    threshold: 50000,
    icon: "🎧",
    description: "Agora a notificação chega com suspense de filme.",
  },
  {
    title: "Passou de um Kwid",
    threshold: 75000,
    icon: "🚗",
    description: "Quando o rotativo vira concessionária imaginária.",
  },
  {
    title: "Carnê deluxe",
    threshold: 100000,
    icon: "📚",
    description: "A dívida já tem lombada, prefácio e edição especial.",
  },
  {
    title: "Open bar de juros",
    threshold: 150000,
    icon: "🍾",
    description: "O banco brindou e o Ale pagou a conta.",
  },
  {
    title: "Entrada de apartamento imaginário",
    threshold: 200000,
    icon: "🏠",
    description: "Já virou conversa séria com corretor fictício.",
  },
  {
    title: "Fatura em horário nobre",
    threshold: 300000,
    icon: "📺",
    description: "A dívida merece comercial no intervalo.",
  },
  {
    title: "Consultoria do caos",
    threshold: 500000,
    icon: "📈",
    description: "O gráfico parou de informar e começou a julgar.",
  },
  {
    title: "Meio milhão no roxinho",
    threshold: 750000,
    icon: "💜",
    description: "A cor do cartão agora é estado de espírito.",
  },
  {
    title: "Entrou no modo Serasa Premium",
    threshold: 1000000,
    icon: "🏦",
    description: "A planilha já pede CPF antes de abrir.",
  },
  {
    title: "Milionário do avesso",
    threshold: 1500000,
    icon: "🔄",
    description: "Patrimônio negativo também é uma forma de presença.",
  },
  {
    title: "Dívida com assessoria",
    threshold: 2000000,
    icon: "🤵",
    description: "Agora o débito chega de blazer.",
  },
  {
    title: "Crédito em modo novela",
    threshold: 3000000,
    icon: "🎭",
    description: "Todo mês tem revelação, lágrima e plot twist.",
  },
  {
    title: "Banco fazendo alongamento",
    threshold: 5000000,
    icon: "🧘",
    description: "O rotativo aqueceu para correr mais longe.",
  },
  {
    title: "Oito dígitos de emoção",
    threshold: 10000000,
    icon: "🔥",
    description: "A calculadora já pediu férias.",
  },
  {
    title: "Patrocínio do desespero",
    threshold: 25000000,
    icon: "🏟️",
    description: "Dava nome a estádio, mas escolheu virar juros.",
  },
  {
    title: "Fatura com CEP próprio",
    threshold: 50000000,
    icon: "📍",
    description: "A dívida já ocupa região metropolitana.",
  },
  {
    title: "Modo conselho administrativo",
    threshold: 75000000,
    icon: "🪑",
    description: "Agora precisa ata para acompanhar a fatura.",
  },
  {
    title: "Cem milhões de motivo",
    threshold: 100000000,
    icon: "💣",
    description: "A zoeira virou ativo de alto risco.",
  },
  {
    title: "Aleverso financeiro",
    threshold: 150000000,
    icon: "🌀",
    description: "Entramos numa realidade onde o boleto tem gravidade.",
  },
  {
    title: "Dívida com helicóptero",
    threshold: 250000000,
    icon: "🚁",
    description: "Ela não chega mais por e-mail, ela pousa.",
  },
  {
    title: "Meio bilhão de silêncio",
    threshold: 500000000,
    icon: "🌑",
    description: "Até o extrato ficou respeitoso.",
  },
  {
    title: "Setecentos milhões e contando",
    threshold: 700000000,
    icon: "🧨",
    description: "A meta já aparece no retrovisor, suando frio.",
  },
  {
    title: "Quase um país pequeno",
    threshold: 850000000,
    icon: "🗺️",
    description: "A dívida começou a estudar geopolítica.",
  },
  {
    title: "Portal do bilhão",
    threshold: 950000000,
    icon: "🚪",
    description: "Última parada antes do confete financeiro.",
  },
  {
    title: "Pré-bilionário invertido",
    threshold: 990000000,
    icon: "⏳",
    description: "Falta pouco para a festa mais errada do ano.",
  },
  {
    title: "Bilionário invertido",
    threshold: GOAL,
    icon: "🎉",
    description: "Um bilhão, só que do lado errado da conta.",
  },
];

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 2,
});

const compactNumber = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const inputs = {
  initialDebt: document.querySelector("#initialDebt"),
  startDate: document.querySelector("#startDate"),
  monthlyRate: document.querySelector("#monthlyRate"),
  projectionMonths: document.querySelector("#projectionMonths"),
  monthlyPayment: document.querySelector("#monthlyPayment"),
  monthSlider: document.querySelector("#monthSlider"),
};

const elements = {
  currentDebt: document.querySelector("#currentDebt"),
  currentMonthLabel: document.querySelector("#currentMonthLabel"),
  goalProgress: document.querySelector("#goalProgress"),
  interestTotal: document.querySelector("#interestTotal"),
  billionEta: document.querySelector("#billionEta"),
  partyMessage: document.querySelector("#partyMessage"),
  chart: document.querySelector("#debtChart"),
  tooltip: document.querySelector("#chartTooltip"),
  achievementCards: document.querySelector("#achievementCards"),
  achievementCount: document.querySelector("#achievementCount"),
  equivalenceCards: document.querySelector("#equivalenceCards"),
  timelineMilestones: document.querySelector("#timelineMilestones"),
  muskEta: document.querySelector("#muskEta"),
  muskNetWorth: document.querySelector("#muskNetWorth"),
  muskOvertakeMonth: document.querySelector("#muskOvertakeMonth"),
  muskOvertakeDebt: document.querySelector("#muskOvertakeDebt"),
  muskProgress: document.querySelector("#muskProgress"),
  muskProgressLabel: document.querySelector("#muskProgressLabel"),
  muskRocket: document.querySelector("#muskRocket"),
  muskTrail: document.querySelector("#muskTrail"),
  muskChart: document.querySelector("#muskChart"),
  muskTooltip: document.querySelector("#muskTooltip"),
  introScreen: document.querySelector("#introScreen"),
  introVideo: document.querySelector("#introVideo"),
  enterSite: document.querySelector("#enterSite"),
  mainApp: document.querySelector("#mainApp"),
  monthCards: document.querySelector("#monthCards"),
  monthListStatus: document.querySelector("#monthListStatus"),
  prevMonth: document.querySelector("#prevMonth"),
  nextMonth: document.querySelector("#nextMonth"),
  jumpToBillion: document.querySelector("#jumpToBillion"),
  loadMoreMonths: document.querySelector("#loadMoreMonths"),
  shareSnapshot: document.querySelector("#shareSnapshot"),
  snapshotPreview: document.querySelector("#snapshotPreview"),
  snapshotImage: document.querySelector("#snapshotImage"),
  snapshotDownload: document.querySelector("#snapshotDownload"),
};

let projection = [];
let selectedMonth = 0;
let visibleMonthCount = MONTH_BATCH_SIZE;
let dailyRefreshTimer;
let alignedToTodayOnLoad = false;
let isDraggingChart = false;
let snapshotObjectUrl;
let muskProjectionRows = [];

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getLocalToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function getElapsedDays(startDate, today = getLocalToday()) {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  return Math.max(Math.floor((today - startDate) / millisecondsPerDay), 0);
}

function readSettings() {
  return { ...FIXED_SETTINGS };
}

function calculateDailyDebt(settings) {
  const today = getLocalToday();
  const elapsedDays = getElapsedDays(settings.startDate, today);
  const dailyRate = Math.pow(1 + settings.monthlyRate, 1 / 30) - 1;
  let debt = settings.initialDebt;
  let accumulatedInterest = 0;

  for (let day = 1; day <= elapsedDays; day += 1) {
    const interest = debt * dailyRate;
    debt += interest;
    accumulatedInterest += interest;

    if (settings.monthlyPayment > 0 && day % 30 === 0) {
      debt = Math.max(debt - settings.monthlyPayment, 0);
    }
  }

  return {
    accumulatedInterest,
    debt,
    elapsedDays,
    today,
  };
}

function buildProjection(settings) {
  const rows = [
    {
      month: 0,
      debt: settings.initialDebt,
      interest: 0,
      paid: 0,
      accumulatedInterest: 0,
    },
  ];

  let debt = settings.initialDebt;
  let accumulatedInterest = 0;

  for (let month = 1; month <= settings.months; month += 1) {
    const interest = debt * settings.monthlyRate;
    const paid = Math.min(settings.monthlyPayment, debt + interest);
    debt = Math.max(debt + interest - paid, 0);
    accumulatedInterest += interest;

    rows.push({
      month,
      debt,
      interest,
      paid,
      accumulatedInterest,
    });
  }

  return rows;
}

function estimateBillionEta(settings) {
  if (settings.initialDebt >= GOAL) return "Já bateu! 🎉";
  if (settings.monthlyRate <= 0) return "Nunca, sem juros";

  let debt = settings.initialDebt;
  for (let month = 1; month <= 600; month += 1) {
    debt = Math.max(debt + debt * settings.monthlyRate - settings.monthlyPayment, 0);
    if (debt >= GOAL) {
      const years = Math.floor(month / 12);
      const months = month % 12;
      if (!years) return `${months} ${months === 1 ? "mês" : "meses"}`;
      if (!months) return `${years} ${years === 1 ? "ano" : "anos"}`;
      return `${years} ${years === 1 ? "ano" : "anos"} e ${months} ${months === 1 ? "mês" : "meses"}`;
    }
    if (debt === 0) return "Quitou antes";
  }

  return "Mais de 50 anos";
}

function getSelectedRow() {
  return projection[selectedMonth] || projection[0];
}

function getCurrentProjectionMonth(settings) {
  const elapsedDays = getElapsedDays(settings.startDate);
  return clamp(Math.round(elapsedDays / 30), 0, settings.months);
}

function fitCurrentDebtText() {
  const debtElement = elements.currentDebt;
  debtElement.style.fontSize = "";

  const maxWidth = debtElement.clientWidth;
  let fontSize = Number.parseFloat(window.getComputedStyle(debtElement).fontSize);

  while (debtElement.scrollWidth > maxWidth && fontSize > 18) {
    fontSize -= 1;
    debtElement.style.fontSize = `${fontSize}px`;
  }
}

function renderEquivalences(currentDebt) {
  elements.equivalenceCards.innerHTML = EQUIVALENCE_ITEMS.map((item) => {
    const quantity = Math.floor(currentDebt / item.price);
    const remainder = currentDebt % item.price;
    const progress = Math.min((remainder / item.price) * 100, 100);
    const nextLabel =
      quantity > 0
        ? `Faltam ${currency.format(item.price - remainder)} para mais 1`
        : `Ainda falta ${currency.format(item.price - currentDebt)} para o primeiro`;

    return `
      <article class="equivalence-card">
        <a class="equivalence-image" href="${item.source}" target="_blank" rel="noreferrer" aria-label="Fonte da foto: ${item.name}">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </a>
        <div class="equivalence-copy">
          <span>${item.name}</span>
          <strong>${compactNumber.format(quantity)}</strong>
          <p>${quantity === 1 ? item.name : item.unit}</p>
          <small>Preço base: ${currency.format(item.price)}</small>
          <div class="equivalence-progress" aria-label="${nextLabel}">
            <span style="width: ${progress}%"></span>
          </div>
          <small>${nextLabel}</small>
        </div>
      </article>
    `;
  }).join("");
}

function renderAchievements(currentDebt) {
  const unlockedCount = ACHIEVEMENTS.filter((achievement) => currentDebt >= achievement.threshold).length;
  const platinumReady = unlockedCount === ACHIEVEMENTS.length;
  elements.achievementCount.textContent = platinumReady
    ? `Platina desbloqueada · ${unlockedCount}/${ACHIEVEMENTS.length}`
    : `${unlockedCount}/${ACHIEVEMENTS.length} troféus rumo à platina`;
  elements.achievementCount.classList.toggle("is-platinum", platinumReady);

  elements.achievementCards.innerHTML = ACHIEVEMENTS.map((achievement, index) => {
    const unlocked = currentDebt >= achievement.threshold;
    const progress = Math.min((currentDebt / achievement.threshold) * 100, 100);
    const rarity =
      achievement.threshold >= GOAL
        ? "platinum"
        : achievement.threshold >= 100000000
          ? "gold"
          : achievement.threshold >= 1000000
            ? "silver"
            : "bronze";
    const rarityLabel = {
      bronze: "Bronze",
      silver: "Prata",
      gold: "Ouro",
      platinum: "Platina",
    }[rarity];
    const status = unlocked
      ? `${rarityLabel} conquistado`
      : `Faltam ${currency.format(achievement.threshold - currentDebt)}`;

    return `
      <article class="achievement-card trophy-${rarity} ${unlocked ? "is-unlocked" : "is-locked"}">
        <div class="achievement-icon" aria-hidden="true">
          <span>${achievement.icon}</span>
        </div>
        <div class="achievement-copy">
          <div class="trophy-meta">
            <span>Troféu ${rarityLabel}</span>
            <span>#${String(index + 1).padStart(2, "0")}</span>
          </div>
          <span>${status}</span>
          <strong>${achievement.title}</strong>
          <p>${achievement.description}</p>
          <small>Marco: ${currency.format(achievement.threshold)}</small>
          <div class="achievement-progress" aria-label="${progress.toFixed(0)}% concluído">
            <span style="width: ${progress}%"></span>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderTimeline(currentDebt) {
  elements.timelineMilestones.innerHTML = TIMELINE_MILESTONES.map((milestone, index) => {
    const hit = projection.find((row) => row.debt >= milestone.value);
    const reached = currentDebt >= milestone.value;
    const status = reached ? "Marco alcançado" : "A caminho";
    const monthText = hit ? `Mês ${hit.month}` : "Fora dos 150 meses";
    const helper = hit
      ? `${currency.format(hit.debt)} projetados nesse ponto`
      : `Ainda não bate ${milestone.label} na projeção atual`;

    return `
      <article class="timeline-item ${reached ? "is-reached" : ""}">
        <div class="timeline-dot">${String(index + 1).padStart(2, "0")}</div>
        <div class="timeline-copy">
          <span>${status}</span>
          <strong>${milestone.label}</strong>
          <p>${monthText}</p>
          <small>${helper}</small>
        </div>
      </article>
    `;
  }).join("");
}

function buildProjectionUntil(settings, target, maxMonths = 360) {
  const rows = buildProjection({ ...settings, months: maxMonths });
  const hit = rows.find((row) => row.debt >= target);
  return {
    hit,
    rows: hit ? rows.slice(0, hit.month + 1) : rows,
  };
}

function formatYearsAndMonths(month) {
  const years = Math.floor(month / 12);
  const months = month % 12;
  if (!years) return `${months} ${months === 1 ? "mês" : "meses"}`;
  if (!months) return `${years} ${years === 1 ? "ano" : "anos"}`;
  return `${years} ${years === 1 ? "ano" : "anos"} e ${months} ${months === 1 ? "mês" : "meses"}`;
}

function drawMuskChart(rows, hit, currentDebt) {
  const canvas = elements.muskChart;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = { top: 28, right: 32, bottom: 54, left: 88 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const minValue = Math.max(FIXED_SETTINGS.initialDebt, 1);
  const maxValue = MUSK_NET_WORTH_BRL * 1.2;
  const minLog = Math.log10(minValue);
  const maxLog = Math.log10(maxValue);
  const scaleY = (value) =>
    padding.top + plotHeight - ((Math.log10(Math.max(value, minValue)) - minLog) / (maxLog - minLog)) * plotHeight;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "#eee7f3";
  ctx.lineWidth = 1;
  ctx.fillStyle = "#6b6375";
  ctx.font = "14px Inter, system-ui, sans-serif";

  const guideValues = [10000, 1000000, 100000000, MUSK_NET_WORTH_BRL];
  guideValues.forEach((value) => {
    const y = scaleY(value);
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    ctx.fillText(value === MUSK_NET_WORTH_BRL ? "Elon Musk" : currency.format(value), 12, y + 5);
  });

  const maxMonth = rows.at(-1)?.month || 1;
  const points = rows.map((row) => ({
    ...row,
    x: padding.left + (plotWidth / Math.max(maxMonth, 1)) * row.month,
    y: scaleY(row.debt),
  }));

  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.strokeStyle = "#820ad1";
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();

  const muskY = scaleY(MUSK_NET_WORTH_BRL);
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(padding.left, muskY);
  ctx.lineTo(width - padding.right, muskY);
  ctx.strokeStyle = "rgba(244, 176, 0, 0.78)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.setLineDash([]);

  const hitPoint = points.find((point) => hit && point.month === hit.month);
  if (hitPoint) {
    ctx.beginPath();
    ctx.arc(hitPoint.x, hitPoint.y, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#f4b000";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
  }

  const currentRatio = Math.min(currentDebt / MUSK_NET_WORTH_BRL, 1);
  const currentX = padding.left + plotWidth * currentRatio;
  const currentY = scaleY(currentDebt);
  ctx.beginPath();
  ctx.arc(currentX, currentY, 8, 0, Math.PI * 2);
  ctx.fillStyle = "#3c075f";
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.stroke();
}

function renderMuskRace(currentDebt) {
  const settings = readSettings();
  const { hit, rows } = buildProjectionUntil(settings, MUSK_NET_WORTH_BRL);
  muskProjectionRows = rows;
  const progress = Math.min((currentDebt / MUSK_NET_WORTH_BRL) * 100, 100);
  const rocketProgress = Math.max(progress, 1.5);

  elements.muskNetWorth.textContent = currency.format(MUSK_NET_WORTH_BRL);
  elements.muskProgress.textContent = `${progress.toFixed(8)}%`;
  elements.muskProgressLabel.textContent =
    progress >= 100 ? "Ale passou o Elon. O capitalismo pediu replay." : "A dívida ainda está abastecendo no Cabo Canaveral.";
  elements.muskRocket.style.left = `${rocketProgress}%`;
  elements.muskTrail.style.width = `${rocketProgress}%`;

  if (hit) {
    elements.muskEta.textContent = `${formatYearsAndMonths(hit.month)} para passar o Elon`;
    elements.muskOvertakeMonth.textContent = `Mês ${hit.month}`;
    elements.muskOvertakeDebt.textContent = `${currency.format(hit.debt)} projetados na ultrapassagem.`;
  } else {
    elements.muskEta.textContent = "Fora da órbita calculada";
    elements.muskOvertakeMonth.textContent = "Depois de 30 anos";
    elements.muskOvertakeDebt.textContent = "A dívida tentou, mas o foguete ficou sem meme.";
  }

  drawMuskChart(rows, hit, currentDebt);
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawSnapshotCard(ctx, x, y, width, height, label, value, helper) {
  drawRoundedRect(ctx, x, y, width, height, 18);
  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.fill();
  ctx.fillStyle = "#6b6375";
  ctx.font = "700 24px Inter, Arial, sans-serif";
  ctx.fillText(label, x + 28, y + 44);
  ctx.fillStyle = "#820ad1";
  ctx.font = "900 48px Inter, Arial, sans-serif";
  ctx.fillText(value, x + 28, y + 100);
  ctx.fillStyle = "#171321";
  ctx.font = "700 24px Inter, Arial, sans-serif";
  ctx.fillText(helper, x + 28, y + 140);
}

async function shareSnapshot() {
  const settings = readSettings();
  const dailyDebt = calculateDailyDebt(settings);
  const selectedRow = getSelectedRow();
  const phrase = SNAPSHOT_PHRASES[selectedMonth % SNAPSHOT_PHRASES.length];
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 675;
  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#3c075f");
  gradient.addColorStop(0.55, "#820ad1");
  gradient.addColorStop(1, "#b01ce8");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
  ctx.font = "900 150px Inter, Arial, sans-serif";
  ctx.fillText("CÚBANK", 520, 385);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 66px Inter, Arial, sans-serif";
  ctx.fillText("Dividômetro do Manha-Manha", 70, 110);
  ctx.font = "700 28px Inter, Arial, sans-serif";
  ctx.fillText("Resumo oficial da graxa velha", 74, 154);

  drawSnapshotCard(
    ctx,
    70,
    210,
    500,
    170,
    "DÍVIDA DO DIA",
    currency.format(dailyDebt.debt),
    `${dateFormatter.format(dailyDebt.today)} · ${dailyDebt.elapsedDays} dias de juros`,
  );
  drawSnapshotCard(
    ctx,
    630,
    210,
    500,
    170,
    "META",
    "R$ 1 BILHÃO",
    `${compactNumber.format(dailyDebt.debt)} / ${compactNumber.format(GOAL)}`,
  );
  drawSnapshotCard(
    ctx,
    70,
    420,
    500,
    150,
    "MÊS SELECIONADO",
    `Mês ${selectedRow.month}`,
    `Projeção: ${currency.format(selectedRow.debt)}`,
  );

  drawRoundedRect(ctx, 630, 420, 500, 150, 18);
  ctx.fillStyle = "rgba(23, 19, 33, 0.82)";
  ctx.fill();
  ctx.fillStyle = "#f4b000";
  ctx.font = "900 28px Inter, Arial, sans-serif";
  ctx.fillText("FRASE ZOEIRA", 660, 464);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 31px Inter, Arial, sans-serif";
  ctx.fillText(phrase, 660, 520, 430);

  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.font = "700 22px Inter, Arial, sans-serif";
  ctx.fillText("Gerado no Dividômetro · juros rotativo 14% ao mês", 70, 630);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Snapshot canvas export failed");

  if (snapshotObjectUrl) URL.revokeObjectURL(snapshotObjectUrl);
  snapshotObjectUrl = URL.createObjectURL(blob);
  elements.snapshotImage.src = snapshotObjectUrl;
  elements.snapshotDownload.href = snapshotObjectUrl;
  elements.snapshotPreview.hidden = false;

  if (window.File && navigator.canShare) {
    const file = new File([blob], "dividometro-manha.png", { type: "image/png" });
    if (!navigator.canShare({ files: [file] })) return;
    try {
      await navigator.share({
        files: [file],
        title: "Dividômetro do Manha-Manha",
        text: `${currency.format(dailyDebt.debt)} de dívida hoje. ${phrase}`,
      });
    } catch {
      // A prévia com download já está disponível quando o compartilhamento nativo é recusado.
    }
  }
}

function updateSummary(settings) {
  const row = getSelectedRow();
  const dailyDebt = calculateDailyDebt(settings);
  const reachedGoal = dailyDebt.debt >= GOAL;

  elements.currentDebt.textContent = currency.format(dailyDebt.debt);
  window.requestAnimationFrame(fitCurrentDebtText);
  const daysLabel = dailyDebt.elapsedDays === 1 ? "1 dia de juros" : `${dailyDebt.elapsedDays} dias de juros`;
  elements.currentMonthLabel.textContent = `${dateFormatter.format(dailyDebt.today)} · ${daysLabel}`;
  elements.goalProgress.textContent = `${compactNumber.format(dailyDebt.debt)} / ${compactNumber.format(GOAL)}`;
  renderAchievements(dailyDebt.debt);
  renderEquivalences(dailyDebt.debt);
  renderTimeline(dailyDebt.debt);
  renderMuskRace(dailyDebt.debt);
  elements.interestTotal.textContent = currency.format(row.accumulatedInterest);
  elements.billionEta.textContent = estimateBillionEta(settings);
  elements.partyMessage.textContent = reachedGoal
    ? "🎉 Ale entrou para a história do Serasa imaginário."
    : `Faltam ${currency.format(Math.max(GOAL - dailyDebt.debt, 0))} para o confete.`;

  document.body.classList.toggle("party-mode", reachedGoal);
}

function drawChart() {
  const settings = readSettings();
  const dailyDebt = calculateDailyDebt(settings);
  const canvas = elements.chart;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = { top: 28, right: 26, bottom: 52, left: 78 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const maxDebt = Math.max(...projection.map((row) => row.debt), dailyDebt.debt, 1);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "#eee7f3";
  ctx.lineWidth = 1;
  ctx.fillStyle = "#6b6375";
  ctx.font = "14px Inter, system-ui, sans-serif";

  for (let i = 0; i <= 4; i += 1) {
    const y = padding.top + (plotHeight / 4) * i;
    const value = maxDebt - (maxDebt / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    ctx.fillText(currency.format(value), 12, y + 5);
  }

  const points = projection.map((row, index) => {
    const x = padding.left + (plotWidth / Math.max(projection.length - 1, 1)) * index;
    const y = padding.top + plotHeight - (row.debt / maxDebt) * plotHeight;
    return { ...row, x, y };
  });

  const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
  gradient.addColorStop(0, "rgba(130, 10, 209, 0.28)");
  gradient.addColorStop(1, "rgba(130, 10, 209, 0)");

  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.lineTo(points.at(-1).x, height - padding.bottom);
  ctx.lineTo(points[0].x, height - padding.bottom);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.strokeStyle = "#820ad1";
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();

  const selectedPoint = points[selectedMonth];
  if (selectedPoint) {
    ctx.beginPath();
    ctx.arc(selectedPoint.x, selectedPoint.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#f4b000";
    ctx.stroke();
  }

  const currentMonthPosition = clamp(dailyDebt.elapsedDays / 30, 0, settings.months);
  const todayX = padding.left + (plotWidth / Math.max(settings.months, 1)) * currentMonthPosition;
  const todayY = padding.top + plotHeight - (dailyDebt.debt / maxDebt) * plotHeight;

  ctx.save();
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.moveTo(todayX, padding.top);
  ctx.lineTo(todayX, height - padding.bottom);
  ctx.strokeStyle = "rgba(244, 176, 0, 0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(todayX, todayY, 10, 0, Math.PI * 2);
  ctx.fillStyle = "#f4b000";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();

  const label = `Hoje · ${currency.format(dailyDebt.debt)}`;
  ctx.font = "700 14px Inter, system-ui, sans-serif";
  const labelWidth = ctx.measureText(label).width + 20;
  const labelX = clamp(todayX - labelWidth / 2, padding.left, width - padding.right - labelWidth);
  const labelY = clamp(todayY - 42, padding.top + 8, height - padding.bottom - 36);

  ctx.fillStyle = "rgba(23, 19, 33, 0.92)";
  ctx.beginPath();
  ctx.roundRect(labelX, labelY, labelWidth, 30, 8);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillText(label, labelX + 10, labelY + 20);

  return points;
}

function renderMonthCards() {
  const visibleRows = projection.slice(0, visibleMonthCount);
  const visibleCount = visibleRows.length;
  const totalCount = projection.length;
  const lastVisibleMonth = visibleRows.at(-1)?.month ?? 0;

  elements.monthCards.innerHTML = visibleRows
    .map(
      (row) => `
        <button class="month-card ${row.month === selectedMonth ? "is-active" : ""}" type="button" data-month="${row.month}">
          <span>Mês ${row.month}</span>
          <strong>${currency.format(row.debt)}</strong>
          <small>Juros: ${currency.format(row.interest)} | Pago: ${currency.format(row.paid)}</small>
        </button>
      `,
    )
    .join("");

  elements.monthListStatus.textContent = `Mostrando mês 0 ao ${lastVisibleMonth} de ${FIXED_SETTINGS.months}`;
  elements.loadMoreMonths.hidden = visibleCount >= totalCount;
}

function setSelectedMonth(month) {
  selectedMonth = clamp(month, 0, projection.length - 1);
  if (selectedMonth >= visibleMonthCount) {
    visibleMonthCount = Math.min(
      Math.ceil((selectedMonth + 1) / MONTH_BATCH_SIZE) * MONTH_BATCH_SIZE,
      projection.length,
    );
  }
  inputs.monthSlider.value = selectedMonth;
  updateSummary(readSettings());
  drawChart();
  renderMonthCards();
}

function refresh() {
  const settings = readSettings();
  projection = buildProjection(settings);
  inputs.monthSlider.max = settings.months;
  selectedMonth = alignedToTodayOnLoad
    ? clamp(selectedMonth, 0, settings.months)
    : getCurrentProjectionMonth(settings);
  alignedToTodayOnLoad = true;
  visibleMonthCount = clamp(visibleMonthCount, MONTH_BATCH_SIZE, projection.length);
  setSelectedMonth(selectedMonth);
}

function scheduleDailyRefresh() {
  window.clearTimeout(dailyRefreshTimer);
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  dailyRefreshTimer = window.setTimeout(() => {
    refresh();
    scheduleDailyRefresh();
  }, tomorrow - now + 1000);
}

function findChartMonth(event) {
  const rect = elements.chart.getBoundingClientRect();
  const relativeX = event.clientX - rect.left;
  const ratio = clamp(relativeX / rect.width, 0, 1);
  return Math.round(ratio * (projection.length - 1));
}

function showTooltip(event, forcedMonth) {
  const month = forcedMonth ?? findChartMonth(event);
  const row = projection[month];
  if (!row) return;

  const rect = elements.chart.getBoundingClientRect();
  elements.tooltip.hidden = false;
  elements.tooltip.style.left = `${event.clientX - rect.left + 14}px`;
  elements.tooltip.style.top = `${event.clientY - rect.top - 18}px`;
  elements.tooltip.innerHTML = `<strong>Mês ${row.month}</strong><br>${currency.format(row.debt)}`;
}

function showMuskTooltip(event) {
  if (!muskProjectionRows.length) return;
  const rect = elements.muskChart.getBoundingClientRect();
  const relativeX = event.clientX - rect.left;
  const ratio = clamp(relativeX / rect.width, 0, 1);
  const index = clamp(Math.round(ratio * (muskProjectionRows.length - 1)), 0, muskProjectionRows.length - 1);
  const row = muskProjectionRows[index];

  elements.muskTooltip.hidden = false;
  elements.muskTooltip.style.left = `${event.clientX - rect.left + 14}px`;
  elements.muskTooltip.style.top = `${event.clientY - rect.top - 18}px`;
  elements.muskTooltip.innerHTML = `<strong>Mês ${row.month}</strong><br>${currency.format(row.debt)}<br><small>Rumo ao Elon</small>`;
}

function moveChartHandle(event) {
  const month = findChartMonth(event);
  setSelectedMonth(month);
  showTooltip(event, month);
}

function stopDraggingChart(event) {
  if (!isDraggingChart) return;
  isDraggingChart = false;
  elements.chart.classList.remove("is-dragging");
  if (event.pointerId !== undefined && elements.chart.hasPointerCapture?.(event.pointerId)) {
    elements.chart.releasePointerCapture(event.pointerId);
  }
}

function enterMainApp() {
  elements.introScreen.classList.add("is-hidden");
  elements.mainApp.removeAttribute("aria-hidden");
  document.body.classList.remove("intro-active");
}

function scheduleIntroButton() {
  if (elements.introScreen.dataset.buttonScheduled === "true") return;
  elements.introScreen.dataset.buttonScheduled = "true";
  window.setTimeout(() => {
    elements.introScreen.classList.add("show-enter");
  }, 3000);
}

inputs.monthSlider.addEventListener("input", () => setSelectedMonth(Number(inputs.monthSlider.value)));

elements.prevMonth.addEventListener("click", () => setSelectedMonth(selectedMonth - 1));
elements.nextMonth.addEventListener("click", () => setSelectedMonth(selectedMonth + 1));
elements.jumpToBillion.addEventListener("click", () => {
  const goalMonth = projection.find((row) => row.debt >= GOAL);
  setSelectedMonth(goalMonth ? goalMonth.month : projection.length - 1);
});
elements.loadMoreMonths.addEventListener("click", () => {
  visibleMonthCount = Math.min(visibleMonthCount + MONTH_BATCH_SIZE, projection.length);
  renderMonthCards();
});
elements.shareSnapshot.addEventListener("click", () => {
  elements.shareSnapshot.textContent = "Gerando...";
  shareSnapshot()
    .then(() => {
      elements.shareSnapshot.textContent = "Print gerado";
    })
    .catch(() => {
      elements.shareSnapshot.textContent = "Não deu para gerar agora";
    })
    .finally(() => {
      window.setTimeout(() => {
        elements.shareSnapshot.textContent = "Compartilhar print";
      }, 2200);
    });
});

elements.monthCards.addEventListener("click", (event) => {
  const card = event.target.closest("[data-month]");
  if (card) setSelectedMonth(Number(card.dataset.month));
});

elements.chart.addEventListener("pointerdown", (event) => {
  isDraggingChart = true;
  elements.chart.classList.add("is-dragging");
  elements.chart.setPointerCapture?.(event.pointerId);
  moveChartHandle(event);
  event.preventDefault();
});
elements.chart.addEventListener("pointermove", (event) => {
  if (isDraggingChart) {
    moveChartHandle(event);
    event.preventDefault();
    return;
  }
  showTooltip(event);
});
elements.chart.addEventListener("pointerup", stopDraggingChart);
elements.chart.addEventListener("pointercancel", stopDraggingChart);
elements.chart.addEventListener("mouseleave", (event) => {
  stopDraggingChart(event);
  elements.tooltip.hidden = true;
});
elements.chart.addEventListener("click", (event) => moveChartHandle(event));
elements.muskChart.addEventListener("mousemove", showMuskTooltip);
elements.muskChart.addEventListener("mouseleave", () => {
  elements.muskTooltip.hidden = true;
});
elements.enterSite.addEventListener("click", enterMainApp);
elements.introVideo.addEventListener("playing", scheduleIntroButton, { once: true });
const introPlay = elements.introVideo.play();
introPlay?.catch?.(() => {
  scheduleIntroButton();
});
if (!elements.introVideo.paused) scheduleIntroButton();
window.addEventListener("resize", fitCurrentDebtText);

refresh();
scheduleDailyRefresh();
