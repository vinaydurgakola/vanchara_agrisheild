/**
 * Vanachara AgriShield - Agricultural Intelligence Interactive Engine
 * Handles Edge Camera Canvas Simulation, Eco-Friendly Web Audio Synthesizer,
 * Farm Risk Matrix & Sector Grid, Farmer Alert Hub, Device Manager, & Field AI Assistant.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initCanvasSimulator();
  initAudioSynthesizer();
  initRiskCalculator();
  initFarmerAlerts();
  initAddDeviceModule();
  initAIAssistantModule();
});

/* ==========================================
 * 1. TAB NAVIGATION CONTROLLER
 * ========================================== */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const navBtns = document.querySelectorAll('.nav-btn[data-tab]');
  const contents = document.querySelectorAll('.tab-content');

  function switchTab(tabId) {
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    navBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    contents.forEach(content => {
      content.classList.toggle('active', content.id === tabId);
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(btn.dataset.tab);
      document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ==========================================
 * 2. EDGE CAMERA CANVAS SIMULATOR
 * ========================================== */
let canvas, ctx;
let isIntrusionActive = false;
let isThermalMode = false;
let isDeterrentActive = false;
let boarX = -60;
let boarY = 210;
let boarSpeed = 1.5;
let animationFrameId;

function initCanvasSimulator() {
  canvas = document.getElementById('aiCanvas');
  if (!canvas) return;
  ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  document.getElementById('btnSimulateBoar')?.addEventListener('click', () => {
    isIntrusionActive = true;
    boarX = -60;
    boarY = Math.random() * Math.max(80, canvas.height - 170) + 95;
    triggerAlertSMS('CRITICAL', 'Wild boar detected moving along Sector B2 perimeter (Sugarcane field).');
  });

  document.getElementById('btnToggleThermal')?.addEventListener('click', () => {
    isThermalMode = !isThermalMode;
  });

  document.getElementById('btnTriggerDeterrent')?.addEventListener('click', () => {
    triggerDeterrentAction();
  });

  renderCanvas();
}

function renderCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 1. Draw Natural Field Perimeter Background (Strictly 3 colors: #263B2C, #527653, #FFFFFF)
  if (isThermalMode) {
    ctx.fillStyle = '#263B2C';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#263B2C';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle Crop Row Silhouettes
    ctx.fillStyle = '#527653';
    for (let i = 0; i < canvas.width; i += 28) {
      const stalkHeight = 76 + (i % 24);
      ctx.fillRect(i, canvas.height - stalkHeight, 10, stalkHeight);
    }
  }

  // 2. Deterrent Acoustic / Optical Pulse Overlay
  if (isDeterrentActive) {
    ctx.fillStyle = `rgba(255, 255, 255, ${0.06 + Math.random() * 0.1})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(boarX + 35, boarY + 20);
    ctx.stroke();
  }

  // 3. Animal Simulation (Wild Boar)
  if (isIntrusionActive) {
    if (isDeterrentActive) {
      boarX -= boarSpeed * 2.5;
      if (boarX < -80) {
        isIntrusionActive = false;
        isDeterrentActive = false;
        triggerAlertSMS('RESOLVED', 'Threat deflected safely. Boar retreated toward the forest boundary.');
      }
    } else {
      boarX += boarSpeed;
      if (boarX > canvas.width + 40) boarX = -60;
    }

    ctx.save();
    if (isThermalMode) {
      const glow = ctx.createRadialGradient(boarX + 35, boarY + 20, 5, boarX + 35, boarY + 20, 42);
      glow.addColorStop(0, '#FFFFFF');
      glow.addColorStop(0.55, 'rgba(82, 118, 83, 0.65)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(boarX + 35, boarY + 20, 42, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(boarX + 35, boarY + 24, 28, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(boarX + 58, boarY + 19, 10, 8);
    }
    ctx.restore();

    // 4. AI Bounding Box & Detection Overlay
    const boxWidth = 90;
    const boxHeight = 58;
    const boxX = boarX - 5;
    const boxY = boarY - 5;
    const boxColor = isDeterrentActive ? '#527653' : '#FFFFFF';

    ctx.strokeStyle = boxColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);

    // Corner Accents
    ctx.fillStyle = boxColor;
    ctx.fillRect(boxX - 2, boxY - 2, 7, 7);
    ctx.fillRect(boxX + boxWidth - 5, boxY - 2, 7, 7);
    ctx.fillRect(boxX - 2, boxY + boxHeight - 5, 7, 7);
    ctx.fillRect(boxX + boxWidth - 5, boxY + boxHeight - 5, 7, 7);

    const confidence = (94 + Math.sin(Date.now() / 200) * 3).toFixed(1);
    const labelText = isDeterrentActive
      ? `RETREATING (BOAR) ${confidence}%`
      : `TARGET: WILD BOAR ${confidence}%`;

    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = boxColor;
    ctx.fillRect(boxX, boxY - 22, ctx.measureText(labelText).width + 14, 20);

    ctx.fillStyle = isDeterrentActive ? '#FFFFFF' : '#263B2C';
    ctx.fillText(labelText, boxX + 7, boxY - 8);
  }

  // 5. Subtle Reticle & Telemetry Watermark
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.moveTo(0, canvas.height / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 11px Inter, sans-serif';
  ctx.fillText(
    isThermalMode ? 'MODE: THERMAL INFRARED • CAM-02' : 'MODE: OPTICAL NIGHT VISION • CAM-02',
    14,
    22
  );

  animationFrameId = requestAnimationFrame(renderCanvas);
}

/* ==========================================
 * 3. WEB AUDIO ECO-DETERRENT SYNTHESIZER
 * ========================================== */
let audioCtx;

function initAudioSynthesizer() {
  const bars = document.querySelectorAll('.wave-bar');

  setInterval(() => {
    if (!isDeterrentActive) {
      bars.forEach(bar => {
        bar.style.height = `${Math.random() * 24 + 12}%`;
      });
    }
  }, 220);
}

function triggerDeterrentAction() {
  if (!isIntrusionActive) {
    showToastNotification('Simulate a wild boar intrusion first to test real-time deterrence.');
    return;
  }

  isDeterrentActive = true;
  const audioCard = document.querySelector('.audio-card');
  audioCard?.classList.add('active-deterrent');

  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(18000, audioCtx.currentTime + 1.2);

    gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 1.2);
  } catch (e) {
    console.log('Audio API muted or blocked', e);
  }

  setTimeout(() => {
    audioCard?.classList.remove('active-deterrent');
  }, 3500);
}

/* ==========================================
 * 4. AI RISK MATRIX & HEATMAP CALCULATOR
 * ========================================== */
function initRiskCalculator() {
  const sliderTime = document.getElementById('sliderTime');
  const sliderMoon = document.getElementById('sliderMoon');
  const sliderCrop = document.getElementById('sliderCrop');
  const sliderForest = document.getElementById('sliderForest');

  const valTime = document.getElementById('valTime');
  const valMoon = document.getElementById('valMoon');
  const valCrop = document.getElementById('valCrop');
  const valForest = document.getElementById('valForest');

  const overallRiskScore = document.getElementById('overallRiskScore');
  const riskBadge = document.getElementById('riskBadge');

  function calculateRisk() {
    if (!sliderTime || !sliderMoon || !sliderCrop || !sliderForest) return;

    const timeVal = parseInt(sliderTime.value, 10);
    const moonVal = parseInt(sliderMoon.value, 10);
    const cropVal = parseInt(sliderCrop.value, 10);
    const forestVal = parseInt(sliderForest.value, 10);

    const totalScore = Math.min(100, Math.round(
      (timeVal * 0.40) +
      (cropVal * 0.30) +
      (forestVal * 0.20) +
      (moonVal * 0.10)
    ));

    if (valTime) valTime.textContent = timeVal > 70 ? 'Midnight (Peak)' : timeVal > 30 ? 'Dusk' : 'Daylight';
    if (valMoon) valMoon.textContent = `${moonVal}% Visibility`;
    if (valCrop) valCrop.textContent = cropVal > 70 ? 'Harvest Ready' : 'Growing';
    if (valForest) valForest.textContent = `${(5000 - (forestVal * 45)).toFixed(0)}m`;

    if (overallRiskScore) overallRiskScore.textContent = `${totalScore}%`;

    const sectorB2 = document.getElementById('sectorB2');
    if (sectorB2) {
      sectorB2.className = 'sector-tile ' + (totalScore > 65 ? 'high-risk' : totalScore > 40 ? 'med-risk' : 'safe');
      const statusPill = sectorB2.querySelector('.sector-status-pill');
      if (statusPill) {
        statusPill.textContent = totalScore > 65 ? `CRITICAL (${totalScore}%)` : totalScore > 40 ? `WARN (${totalScore}%)` : `SAFE (${totalScore}%)`;
      }
    }

    if (riskBadge) {
      if (totalScore > 65) {
        riskBadge.textContent = 'HIGH INTRUSION RISK';
        riskBadge.style.background = 'var(--color-forest)';
        riskBadge.style.color = 'var(--color-white)';
        riskBadge.style.borderColor = 'var(--color-forest)';
      } else if (totalScore > 40) {
        riskBadge.textContent = 'MODERATE RISK';
        riskBadge.style.background = 'var(--green-tint-strong)';
        riskBadge.style.color = 'var(--color-forest)';
        riskBadge.style.borderColor = 'var(--color-green)';
      } else {
        riskBadge.textContent = 'LOW RISK';
        riskBadge.style.background = 'var(--green-tint)';
        riskBadge.style.color = 'var(--color-green)';
        riskBadge.style.borderColor = 'var(--border-green)';
      }
    }
  }

  [sliderTime, sliderMoon, sliderCrop, sliderForest].forEach(slider => {
    slider?.addEventListener('input', calculateRisk);
  });

  calculateRisk();
}

/* ==========================================
 * 5. FARMER ALERT SIMULATOR (PHONE MOCK)
 * ========================================== */
function initFarmerAlerts() {
  // Initial status bubble rendered in HTML
}

function triggerAlertSMS(type, message) {
  const chatContainer = document.getElementById('phoneChatFeed');
  if (!chatContainer) return;

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${type === 'CRITICAL' ? 'danger-bubble' : ''}`;
  bubble.innerHTML = `
    <strong>AGRISHIELD ALERT [${type}]</strong>
    <p>${message}</p>
    <div class="chat-actions">
      <button class="chat-btn" onclick="triggerDeterrentAction()">Fire Deterrent</button>
    </div>
    <div class="chat-time">${timeStr}</div>
  `;

  chatContainer.appendChild(bubble);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

/* ==========================================
 * 6. ADD NEW DEVICE MANAGEMENT MODULE
 * ========================================== */
function initAddDeviceModule() {
  const modal = document.getElementById('addDeviceModal');
  const btnOpen = document.getElementById('btnOpenAddDevice');
  const btnClose = document.getElementById('btnCloseDeviceModal');
  const btnCancel = document.getElementById('btnCancelModal');
  const form = document.getElementById('addDeviceForm');
  const inputName = document.getElementById('devNameInput');
  const selectSector = document.getElementById('devSectorSelect');
  const selectConn = document.getElementById('devConnSelect');
  const btnTestConn = document.getElementById('btnTestConn');
  const connStatusReadout = document.getElementById('connStatusReadout');
  const deviceListBar = document.getElementById('deviceListBar');
  const typeBtns = document.querySelectorAll('.type-btn');

  if (!modal || !btnOpen) return;

  let selectedType = 'Camera';

  btnOpen.addEventListener('click', () => {
    modal.classList.add('active');
    inputName.classList.remove('has-error');
    if (connStatusReadout) {
      connStatusReadout.className = 'conn-status-text';
      connStatusReadout.textContent = 'Status: Ready to pair';
    }
  });

  function closeModal() {
    modal.classList.remove('active');
    form.reset();
  }

  [btnClose, btnCancel].forEach(btn => {
    btn?.addEventListener('click', closeModal);
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedType = btn.dataset.type || 'Camera';
    });
  });

  btnTestConn?.addEventListener('click', () => {
    if (!connStatusReadout) return;
    connStatusReadout.className = 'conn-status-text testing';
    connStatusReadout.textContent = 'Testing connection handshake...';

    setTimeout(() => {
      connStatusReadout.className = 'conn-status-text success';
      connStatusReadout.textContent = `Connected (${selectConn.value} • Signal 94% • Latency 12ms)`;
    }, 900);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameVal = inputName.value.trim();
    if (!nameVal) {
      inputName.classList.add('has-error');
      inputName.focus();
      return;
    }

    inputName.classList.remove('has-error');
    const sectorVal = selectSector.value;

    if (deviceListBar) {
      const chip = document.createElement('span');
      chip.className = 'device-chip';
      chip.innerHTML = `<span class="dot-status green"></span> ${selectedType}: ${nameVal} (${sectorVal})`;
      chip.style.animation = 'fadeIn 0.3s ease';
      deviceListBar.appendChild(chip);
    }

    showToastNotification(`Device added — receiving telemetry from ${nameVal}.`);
    closeModal();
  });
}

/* ==========================================
 * 7. TOAST NOTIFICATION ENGINE
 * ========================================== */
function showToastNotification(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    </span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('active');
  }, 50);

  setTimeout(() => {
    toast.classList.remove('active');
    setTimeout(() => toast.remove(), 350);
  }, 4000);
}

/* ==========================================
 * 8. FIELD AI INSTRUCTIONS & DIAGNOSTIC MODULE
 * ========================================== */
function initAIAssistantModule() {
  const chipBtns = document.querySelectorAll('.ai-chip-btn');
  const queryInput = document.getElementById('aiQueryInput');
  const btnAskAI = document.getElementById('btnAskAI');
  const btnRunDiagnostic = document.getElementById('btnRunAIDiagnostic');
  const responseBody = document.getElementById('aiResponseBody');
  const responseTimestamp = document.getElementById('aiTimestamp');

  if (!responseBody) return;

  const aiKnowledgeBase = {
    'boar-vision': {
      title: 'Edge Camera Sensor (YOLOv8-Nano)',
      confidence: '96.8% Detection Precision',
      latency: '165 ms Inference',
      content: `
        <p><strong>1. Thermal &amp; RGB Dual Perception:</strong> Camera nodes capture 1080p thermal infrared and night-vision frames at 30 FPS along forest boundaries.</p>
        <p><strong>2. On-Device Edge YOLOv8 Processing:</strong> Running on local NPU hardware, the model identifies quadrupedal motion vectors specific to <i>Sus scrofa</i> (Wild Boar).</p>
        <p><strong>3. Field Instruction:</strong> Keep Sector B2 perimeter path clear of tall weeds within 1.5m of sensor poles to preserve unobstructed thermal sightlines.</p>
        <div class="ai-response-grid">
          <div class="ai-stat-box">
            <div class="ai-stat-title">Bounding Box Speed</div>
            <div class="ai-stat-val">165 ms</div>
          </div>
          <div class="ai-stat-box">
            <div class="ai-stat-title">False Positive Rate</div>
            <div class="ai-stat-val">&lt; 1.2%</div>
          </div>
          <div class="ai-stat-box">
            <div class="ai-stat-title">Target Classification</div>
            <div class="ai-stat-val">Wild Pig / Boar</div>
          </div>
        </div>
      `
    },
    'disease-protection': {
      title: 'Disease Protection & Foliar Health Intelligence',
      confidence: '96.4% Canopy Health Index',
      latency: 'Continuous Leaf Microclimate Scan',
      content: `
        <p><strong>1. Early Blight &amp; Red Rot Surveillance:</strong> Edge camera spectral contrast and microclimate sensors monitor leaf wetness duration and canopy discoloration across Sugarcane, Wheat, and Maize sectors.</p>
        <p><strong>2. Preventive Field Instruction:</strong> Shift irrigation cycles to early morning (05:30–07:30 AM) in Sector B2 so foliage dries quickly, keeping fungal spore germination risk under 10%.</p>
        <div class="ai-response-grid">
          <div class="ai-stat-box">
            <div class="ai-stat-title">Leaf Moisture</div>
            <div class="ai-stat-val">62% Optimal</div>
          </div>
          <div class="ai-stat-box">
            <div class="ai-stat-title">Fungal Risk</div>
            <div class="ai-stat-val">Low (8%)</div>
          </div>
          <div class="ai-stat-box">
            <div class="ai-stat-title">Intervention Needed</div>
            <div class="ai-stat-val">None (Preventive Watch)</div>
          </div>
        </div>
      `
    },
    'risk-matrix': {
      title: 'Field AI Intrusion Risk Matrix',
      confidence: 'Multi-Variable Weighted Risk',
      latency: 'Real-Time Dynamic Score',
      content: `
        <p><strong>Weighted Formula:</strong> The Field AI forecasts intrusion likelihood hours before animals approach using four agricultural parameters:</p>
        <div style="background: var(--green-tint); padding: 12px 14px; border-radius: 8px; margin: 10px 0; font-size: 0.85rem; font-weight: 600; border: 1px solid var(--border-green); color: var(--color-forest);">
          Risk Score = (Time_of_Day × 40%) + (Crop_Maturity × 30%) + (Forest_Proximity × 20%) + (Moon_Darkness × 10%)
        </div>
        <p><strong>Field Instruction:</strong> When risk exceeds 65% in harvest-ready sugarcane sectors, arm automated ultrasonic perimeter nodes at dusk.</p>
      `
    },
    'ultrasonic': {
      title: 'Eco-Friendly Dynamic Detection Engine',
      confidence: '100% Non-Lethal & Humane',
      latency: 'Instant Audio Trigger',
      content: `
        <p><strong>1. High-Frequency Sweeps (18 kHz – 22 kHz):</strong> Ultrasonic tones create localized auditory discomfort for wild boars without disturbing nearby villages.</p>
        <p><strong>2. Randomized Predator Profiles:</strong> Intersperses adaptive acoustic deterrents so animals never habituate to a repetitive siren.</p>
        <p><strong>3. Field Instruction:</strong> Orient directional speakers outward toward forest borders at a 15-degree downward tilt for optimal acoustic coverage.</p>
      `
    },
    'offgrid': {
      title: 'Off-Grid Solar IoT Mesh Architecture',
      confidence: 'Solar + LiFePO4 (99.9% Uptime)',
      latency: 'LoRaWAN Long Range (3 km)',
      content: `
        <p><strong>1. Solar Autonomy:</strong> Each perimeter pole uses a 10W solar panel and LiFePO4 battery pack delivering 72 hours of backup power.</p>
        <p><strong>2. LoRaWAN Mesh Network:</strong> Sensor nodes transmit field alerts over 868/915 MHz channels up to 3 km without requiring continuous cellular coverage.</p>
      `
    },
    'livestock': {
      title: 'Selective Target Protection & Livestock Safety',
      confidence: 'Species-Specific Acoustic Pitch',
      latency: 'Safe Range Filtering',
      content: `
        <p><strong>Target Discrimination:</strong> Edge vision verifies target identity before triggering deterrence, preventing false alarms around cattle barns or farm dogs.</p>
        <p><strong>Zero Injury Guarantee:</strong> 100% non-lethal and aligned with sustainable wildlife conservation practices.</p>
      `
    }
  };

  function displayAIResponse(data) {
    if (responseTimestamp) {
      responseTimestamp.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }

    responseBody.style.opacity = '0';
    setTimeout(() => {
      responseBody.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; gap: 12px; flex-wrap: wrap;">
          <h4 style="color: var(--color-forest); font-size: 1.05rem;">${data.title}</h4>
          <span class="status-pill">${data.confidence}</span>
        </div>
        ${data.content}
        <div style="margin-top: 14px; padding-top: 10px; border-top: 1px solid var(--border-subtle); display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--forest-muted);">
          <span>Inference Latency: ${data.latency || '< 200 ms'}</span>
          <span>Status: Verified Edge Execution</span>
        </div>
      `;
      responseBody.style.opacity = '1';
      responseBody.style.transition = 'opacity 0.25s ease';
    }, 140);
  }

  chipBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      chipBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.dataset.question;
      if (aiKnowledgeBase[key]) {
        displayAIResponse(aiKnowledgeBase[key]);
      }
    });
  });

  function handleCustomQuery() {
    const text = queryInput.value.trim();
    if (!text) {
      displayAIResponse(aiKnowledgeBase['boar-vision']);
      return;
    }

    const lower = text.toLowerCase();
    let response;

    if (lower.includes('disease') || lower.includes('blight') || lower.includes('fung') || lower.includes('leaf') || lower.includes('moisture') || lower.includes('health')) {
      response = aiKnowledgeBase['disease-protection'];
    } else if (lower.includes('boar') || lower.includes('pig') || lower.includes('vision') || lower.includes('detect') || lower.includes('camera')) {
      response = aiKnowledgeBase['boar-vision'];
    } else if (lower.includes('risk') || lower.includes('predict') || lower.includes('calculate') || lower.includes('score') || lower.includes('time') || lower.includes('night')) {
      response = aiKnowledgeBase['risk-matrix'];
    } else if (lower.includes('sound') || lower.includes('audio') || lower.includes('ultrasonic') || lower.includes('deter') || lower.includes('harm') || lower.includes('kill')) {
      response = aiKnowledgeBase['ultrasonic'];
    } else if (lower.includes('solar') || lower.includes('lora') || lower.includes('power') || lower.includes('grid') || lower.includes('battery')) {
      response = aiKnowledgeBase['offgrid'];
    } else if (lower.includes('cow') || lower.includes('cattle') || lower.includes('dog') || lower.includes('pet') || lower.includes('domestic')) {
      response = aiKnowledgeBase['livestock'];
    } else {
      response = {
        title: `Field AI Guidance: "${text}"`,
        confidence: 'High Confidence Match',
        latency: '142 ms Edge Compute',
        content: `
          <p><strong>Telemetry Review:</strong> Evaluated <i>"${text}"</i> against Sector B2 optical feeds, foliar moisture logs, and perimeter acoustic sensors.</p>
          <p><strong>Recommended Field Action:</strong> Maintain automated edge monitoring on Sector B2 during nocturnal peak hours while keeping morning irrigation schedules consistent to preserve low fungal blight risk.</p>
          <div class="ai-response-grid">
            <div class="ai-stat-box">
              <div class="ai-stat-title">Perimeter Readiness</div>
              <div class="ai-stat-val">Armed (Zero Harm)</div>
            </div>
            <div class="ai-stat-box">
              <div class="ai-stat-title">Canopy Condition</div>
              <div class="ai-stat-val">96.4% Healthy</div>
            </div>
          </div>
        `
      };
    }

    displayAIResponse(response);
  }

  btnAskAI?.addEventListener('click', handleCustomQuery);
  queryInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCustomQuery();
  });

  btnRunDiagnostic?.addEventListener('click', () => {
    if (responseTimestamp) responseTimestamp.textContent = 'Scanning...';
    responseBody.innerHTML = `
      <div style="padding: 16px; text-align: center;">
        <div style="font-size: 1rem; color: var(--color-forest); margin-bottom: 10px; font-weight: 600;">
          Running Full Field Sensor &amp; Crop Health Diagnostic...
        </div>
        <div style="width: 100%; background: var(--green-tint); height: 8px; border-radius: 4px; overflow: hidden; margin: 12px 0;">
          <div id="aiScanProgress" style="width: 15%; height: 100%; background: var(--color-green); transition: width 0.4s ease;"></div>
        </div>
        <div id="aiScanStatusText" style="font-size: 0.82rem; color: var(--forest-sub);">Connecting to edge sensor nodes...</div>
      </div>
    `;

    const progress = document.getElementById('aiScanProgress');
    const statusText = document.getElementById('aiScanStatusText');

    setTimeout(() => {
      if (progress) progress.style.width = '45%';
      if (statusText) statusText.textContent = 'Verifying YOLOv8 edge vision and thermal contrast...';
    }, 550);

    setTimeout(() => {
      if (progress) progress.style.width = '80%';
      if (statusText) statusText.textContent = 'Inspecting foliar moisture indices and ultrasonic array...';
    }, 1100);

    setTimeout(() => {
      if (progress) progress.style.width = '100%';
      displayAIResponse({
        title: 'Live System & Field Health Diagnostic Report',
        confidence: 'All Systems Optimal (100%)',
        latency: '1.7s Diagnostic Scan',
        content: `
          <div class="ai-response-grid">
            <div class="ai-stat-box">
              <div class="ai-stat-title">Edge Cameras</div>
              <div class="ai-stat-val">3/3 Online (30 FPS)</div>
            </div>
            <div class="ai-stat-box">
              <div class="ai-stat-title">YOLOv8 Latency</div>
              <div class="ai-stat-val">168 ms Avg</div>
            </div>
            <div class="ai-stat-box">
              <div class="ai-stat-title">Canopy Health</div>
              <div class="ai-stat-val">96.4% Healthy</div>
            </div>
            <div class="ai-stat-box">
              <div class="ai-stat-title">Solar Battery Node</div>
              <div class="ai-stat-val">98% Charged</div>
            </div>
          </div>
          <p style="color: var(--color-green); font-weight: 600;">AgriShield is actively protecting Sectors A1, B2, and C3 with zero gaps detected.</p>
        `
      });
    }, 1650);
  });
}
