/* Tamagotchi del Reporterito — juego local, sin dependencias. */

const STORAGE_KEY = "reporterito-save-v1";
const STAT_INFO = {
  hugs: { label: "Abrazos", icon: "🫂" },
  affection: { label: "Cariño", icon: "💗" },
  messages: { label: "Mensajes", icon: "💬" },
  energy: { label: "Energía emocional", icon: "⚡" },
  trust: { label: "Confianza", icon: "🔐" }
};

const DEFAULT_STATE = {
  stats: { hugs: 68, affection: 72, messages: 61, energy: 66, trust: 74 },
  achievements: [], counts: { hugs: 0, messages: 0, piojitos: 0, thoughts: 0 },
  chat: { totalSent: 0, recent: [], unlockedSpecials: [] },
  rewardOpened: false, startedAt: Date.now(), lastSaved: Date.now(), highLoveSince: null,
  petTaps: 0, daringUntil: 0
};

const achievementInfo = {
  firstHug: ["🫂", "Primer abrazo", "El protocolo de apapacho comenzó"],
  teAmo: ["💘", "Te amo", "Declaración oficial registrada"],
  perfectDay: ["💯", "Día perfecto", "Todas las barras al máximo"],
  survivor: ["🏅", "Sobreviviente", "Una larga guardia de amor"],
  spoiled: ["👑", "Consentido", "Recibió muchos abrazos"],
  simp: ["📸", "Simp", "Pensó demasiado en la directiva"],
  speedrun: ["💍", "Matrimonio speedrun", "Amor alto sin interrupciones"],
  burger: ["🍔", "Hamburguesa salvadora", "La energía volvió al sistema"],
  present: ["🚪", "Directiva presente", "El reporterito recibió la mejor visita del día"],
  eternalChat: ["💬", "Chat eterno", "El reporterito podría hablar con la Directiva todo el día"],
  lifetimeMessages: ["📱", "Mensajes para toda la vida", "La Directiva y el reporterito podrían hablar durante siglos"],
  romanticBibles: ["📖", "Biblias románticas", "Se detectó una cantidad peligrosa de amor escrito"],
  whatsappPremium: ["💎", "WhatsApp Premium", "El reporterito ya no distingue entre el juego y extrañar a la Directiva"]
};

const moodMessages = {
  enamorado: ["El reporterito está viendo fotos de la directiva otra vez.", "Nivel de enamoramiento: peligrosamente alto.", "El reporterito sobrevivió otro día gracias a la directiva."],
  feliz: ["El reporterito anda sonriendo como menso por culpa de la directiva.", "La directiva acaba de salvar emocionalmente al reporterito.", "El reporterito recibió amor y ahora está brillando."],
  tranquilo: ["El reporterito está trabajando, pero pensando en la directiva cada 5 minutos.", "El reporterito está estable, pero necesita cariñito preventivo.", "Todo tranquilo en el departamento de amor."],
  triste: ["El reporterito está triste porque extraña a la directiva.", "El reporterito extraña a la directiva.", "Se detectó ausencia grave de amor."],
  "muy-triste": ["El reporterito lleva horas esperando un mensaje.", "Emergencia emocional: la directiva debe intervenir.", "El reporterito está en modo dramático."],
  abrazos: ["Se detectó una severa falta de abrazos.", "El reporterito necesita un abrazo urgentemente.", "Sin abrazos, el sistema del reporterito empieza a fallar."],
  esperando: ["El reporterito revisó WhatsApp por décima vez.", "El reporterito está esperando mensajito de la directiva.", "Notificación fantasma detectada."],
  dormido: ["El reporterito sueña con la directiva.", "El reporterito duerme abrazando recuerdos bonitos.", "Modo sueño activado: pensando en la directiva."],
  enfermo: ["Diagnóstico: enamorado hasta las orejas.", "El reporterito tiene sobredosis de amor.", "No hay cura. Solo más besitos."],
  atrevido: ["La directiva se veía demasiado guapa hoy.", "Pensamientos impuros detectados.", "Alerta: reporterito extremadamente enamorado."]
};

const ambientMessages = [
  "El reporterito está escribiendo un mensaje de 4 párrafos.",
  "El reporterito acaba de presumir a la directiva.",
  "El reporterito encontró una foto de ustedes y se quedó viendo 10 minutos.",
  "El reporterito fue productivo durante 3 minutos antes de pensar en la directiva.",
  "El reporterito está escuchando canciones románticas otra vez.",
  "El reporterito recibió piojito imaginario.",
  "El reporterito está contando los días para volver a verla.",
  "El reporterito activó el modo extrañar.",
  "El reporterito acaba de sonreír viendo una notificación.",
  "El reporterito está orgulloso de la directiva.",
  "Última hora: periodista local pierde la concentración por una mujer guapísima.",
  "El reporterito redactó un boletín titulado: ‘La amo mucho’."
];

/* Las únicas frases escritas desde la voz de la Directiva viven aquí. */
const CHAT_CATEGORIES = {
  "Románticas": [
    "Te amo muchísimo.", "Te extraño.", "Estoy pensando en ti.", "Gracias por existir.",
    "Hoy me acordé de ti todo el día.", "Eres mi persona favorita.", "Quiero abrazarte.",
    "Quiero verte.", "Me haces muy feliz.", "Me encanta hablar contigo.",
    "Eres mi lugar seguro.", "Estoy orgullosa de ti.", "Me haces sentir querida.",
    "Gracias por cuidarme.", "No olvides que te amo."
  ],
  "Ternuritas": [
    "¿Ya comiste?", "¿Ya tomaste agua?", "¿Cómo te sientes hoy?", "¿Dormiste bien?",
    "¿Necesitas un abrazo?", "¿Cómo estuvo tu día?", "Espero que estés bien.",
    "Cuídate mucho.", "No trabajes demasiado.", "Descansa tantito.",
    "Te mando piojito virtual.", "Aquí tienes un besito.", "Aquí tienes dos besitos.",
    "Aquí tienes diez besitos.", "Te mando un abrazo gigante."
  ],
  "Directiva oficial": [
    "La directiva solicita un reporte emocional.", "La directiva autoriza abrazos ilimitados.",
    "La directiva autoriza una cita.", "La directiva exige sonrisas.",
    "La directiva solicita una actualización amorosa.", "La directiva aprueba piojito premium.",
    "La directiva activó protocolo de besitos.", "La directiva detectó exceso de ternura.",
    "La directiva autoriza descanso emocional.", "La directiva solicita fotos del reporterito."
  ],
  "Coquetas": [
    "Hoy te ves muy guapo.", "¿Por qué eres tan lindo?", "Me gustas mucho.",
    "Extraño tus abrazos.", "Extraño tus besos.", "Quiero verte ya.",
    "Te ves demasiado bonito hoy.", "No me distraigas que estoy pensando en ti.",
    "¿Sabías que me encantas?", "Creo que estoy enamorada de ti otra vez."
  ],
  "Divertidas": [
    "¿Sigues vivo reporterito?", "Reporte oficial de supervivencia.",
    "¿Cuántas veces pensaste en mí hoy?", "¿Ya presumiste a la directiva?",
    "¿Ya escuchaste canciones románticas?", "¿Ya activaste modo extrañar?",
    "¿Cuántas hamburguesas llevas hoy?", "¿Otra vez viendo mis fotos?",
    "¿Otra vez sonriendo por mis mensajes?", "¿Otra vez enamorado?"
  ],
  "Especiales": [
    "Te adoro en aceite.", "Gracias por quedarte.", "Me haces sentir en casa.",
    "Ojalá pudiera abrazarte ahora.", "Estoy feliz de que existas.",
    "Siempre voy a apoyarte.", "Confío en ti.", "Gracias por tu paciencia.",
    "Gracias por amarme.", "Eres mi reporterito favorito."
  ]
};

/* 80 respuestas diferentes. Las primeras 70 corresponden una a una con las frases anteriores. */
const REPORTER_RESPONSES = [
  "El reporterito acaba de reiniciar su corazón en modo amor.",
  "El reporterito activó modo extrañar y quiere verla ya.",
  "El reporterito se quedó pensando que quizá ambos se pensaban al mismo tiempo.",
  "El reporterito agradeció en silencio que ella exista.",
  "El reporterito confirmó que también pensó en ella demasiadas veces.",
  "El reporterito recibió el nombramiento más bonito de su vida.",
  "El reporterito quiere correr directo a esos abrazos.",
  "El reporterito ya empezó a contar los segundos para verla.",
  "El reporterito recibió un golpe crítico de felicidad.",
  "El reporterito podría quedarse hablando con ella hasta que salga el sol.",
  "El reporterito guardó ese mensaje como refugio emocional.",
  "El reporterito desbloqueó fuerza emocional nivel legendario.",
  "El reporterito se sintió afortunado de poder quererla bonito.",
  "El reporterito prometió seguir cuidándola con todo el corazón.",
  "Sistema emocional actualizado: el cariño subió demasiado rápido.",
  "El reporterito se sintió cuidado y prometió comer algo rico.",
  "El reporterito tomó agua inmediatamente para evitar un reporte administrativo.",
  "Reporte del reporterito: sensible, enamorado y mucho mejor después de leerla.",
  "El reporterito confesó que durmió pensando en ella.",
  "El reporterito acepta el abrazo y solicita que dure aproximadamente para siempre.",
  "El reporterito guardó lo mejor de su día para contárselo a ella.",
  "El reporterito se sintió acompañado incluso a través de la pantalla.",
  "El reporterito prometió cuidarse para que la Directiva no se preocupe.",
  "El reporterito cerró la computadora tres minutos antes de lo previsto. Progreso.",
  "El reporterito activó una pausa de cariño preventivo.",
  "El reporterito recibió piojito emocional y entró en paz absoluta.",
  "Alerta pixelada: un besito aterrizó directo en el corazón del reporterito.",
  "El reporterito archivó dos besitos en la carpeta de asuntos urgentes.",
  "El reporterito colapsó feliz bajo una cantidad irresponsable de besitos.",
  "El reporterito también quiere abrazarla como si fuera su lugar seguro.",
  "Reporte del reporterito: enamorado, sensible y con necesidad urgente de abrazos.",
  "El reporterito acepta oficialmente todos los abrazos autorizados.",
  "El reporterito cancelaría todo su calendario por esa cita.",
  "El reporterito obedeció y sonrió como menso frente a la pantalla.",
  "Sistema emocional actualizado: nivel de amor peligrosamente saludable.",
  "El reporterito entró en modo paz absoluta gracias al piojito premium.",
  "Alerta pixelada: protocolo de besitos recibido y procesado con emoción.",
  "El reporterito intentó ocultar la ternura, pero los píxeles lo delataron.",
  "El reporterito recuperó estabilidad emocional y bajó los hombritos.",
  "El reporterito está buscando su mejor ángulo pixelado.",
  "Alerta pixelada: el reporterito se puso rojo en resolución 8 bits.",
  "El reporterito tampoco entiende por qué se derrite tan fácil con ella.",
  "El reporterito se quedó viendo la pantalla demasiado tiempo.",
  "El reporterito también extraña abrazarla como si fuera su lugar seguro.",
  "El reporterito tuvo pensamientos intensos, pero se hizo el inocente.",
  "El reporterito ya estaba listo desde antes de terminar de leer.",
  "El reporterito no supo qué contestar y se puso rojo en 8 bits.",
  "El reporterito activó modo nerviosito enamorado.",
  "El reporterito confirmó que ella le encanta todavía más.",
  "El reporterito acaba de morir, revivir y volver a enamorarse.",
  "Reporte del reporterito: sigue vivo gracias a dosis regulares de cariño.",
  "El reporterito sobrevivió, aunque extrañar a la Directiva estuvo cerca de vencerlo.",
  "El reporterito perdió la cuenta después de pensar en ella cuarenta y siete veces.",
  "El reporterito confirmó que presumirla ya forma parte de su rutina diaria.",
  "El reporterito lleva tres canciones imaginando que todas hablan de ustedes.",
  "El reporterito activó modo extrañar desde que abrió los ojos.",
  "El reporterito declaró que esa información está protegida por secreto profesional.",
  "El reporterito fue descubierto mirando sus fotos con cara de enamorado.",
  "El reporterito leyó el mensaje tres veces y sonrió como menso.",
  "El reporterito confirmó que el enamoramiento sigue fuera de control.",
  "El reporterito procesó el aceite y determinó que era amor de alta calidad.",
  "El reporterito guardó ese agradecimiento para los días difíciles.",
  "El reporterito sintió que podía descansar porque estaba en casa con ella.",
  "El reporterito cerró los ojos e imaginó ese abrazo con lujo de detalle.",
  "El reporterito está feliz de compartir el planeta y el mismo huso horario con ella.",
  "El reporterito recibió fuerza emocional y se sintió invencible.",
  "El reporterito recibió esa confianza con cuidado y la guardó cerca del corazón.",
  "El reporterito agradeció que ella entienda incluso sus días lentos.",
  "El reporterito pensó que amarla es una de sus cosas favoritas.",
  "El reporterito recibió el título oficial que siempre había querido.",
  "El reporterito acaba de sonreír como menso porque le habló la Directiva.",
  "Sistema emocional actualizado: felicidad premium desbloqueada.",
  "Alerta pixelada: daño crítico de ternura detectado.",
  "El reporterito está pateando los pies de felicidad.",
  "El reporterito quiere guardar este mensaje en una vitrina.",
  "El reporterito se derritió un poquito y necesita rearmarse.",
  "El reporterito abrazó el celular como medida emocional de emergencia.",
  "Reporte del reporterito: día mejorado en un 300%.",
  "El reporterito recibió medicina emocional directamente en el chat.",
  "Sistema emocional estable: el reporterito se siente querido y acompañado."
];

const SPECIAL_CONVERSATIONS = [
  { id: "favorite", trigger: "El reporterito respiró hondo y escribió: ‘Yo también te amo’.\nEl reporterito pregunta: ‘¿Sabías que eres mi persona favorita?’", options: [
    ["Sí ❤️", { affection: 12 }], ["Obviamente ❤️", { trust: 12 }], ["Siempre ❤️", { energy: 12 }]
  ] },
  { id: "date", trigger: "El reporterito abrió su agenda imaginaria y preguntó: ‘¿Nuestra cita puede durar todo el día?’", options: [
    ["Todo el día 💕", { affection: 10 }], ["Y toda la noche ✨", { energy: 10 }], ["Hasta que nos corran 😂", { trust: 10 }]
  ] },
  { id: "hug", trigger: "El reporterito extendió los bracitos pixelados: ‘¿Qué tipo de abrazo necesita la Directiva?’", options: [
    ["Uno infinito", { hugs: 15 }], ["Uno apretadito", { affection: 10 }], ["Todos", { trust: 8, hugs: 8 }]
  ] },
  { id: "proud", trigger: "El reporterito se emocionó y preguntó: ‘¿Puedo guardar este mensaje para leerlo en días difíciles?’", options: [
    ["Para siempre", { trust: 14 }], ["Es tuyo 💗", { affection: 12 }], ["Te mandaré más", { energy: 12 }]
  ] },
  { id: "home", trigger: "El reporterito bajó la voz: ‘Si tú eres mi casa, ¿puedo quedarme cerquita?’", options: [
    ["Siempre", { trust: 14 }], ["Aquí cabes", { affection: 14 }], ["Ven ya", { energy: 14 }]
  ] }
];

let state = loadState();
let currentMood = "tranquilo";
let currentEvent = null;
let messageTimer;
let activeChatCategory = Object.keys(CHAT_CATEGORIES)[0];
let chatBusy = false;
let pendingSpecial = null;

const $ = (selector) => document.querySelector(selector);
const randomFrom = (array) => array[Math.floor(Math.random() * array.length)];
const clamp = (number) => Math.max(0, Math.min(100, Math.round(number)));
const average = () => Object.values(state.stats).reduce((a, b) => a + b, 0) / 5;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return structuredClone(DEFAULT_STATE);
    const elapsedMinutes = Math.min(240, (Date.now() - (saved.lastSaved || Date.now())) / 60000);
    const merged = {
      ...structuredClone(DEFAULT_STATE), ...saved,
      stats: { ...DEFAULT_STATE.stats, ...saved.stats },
      counts: { ...DEFAULT_STATE.counts, ...saved.counts },
      chat: { ...DEFAULT_STATE.chat, ...(saved.chat || {}) }
    };
    Object.keys(merged.stats).forEach(key => merged.stats[key] = clamp(merged.stats[key] - elapsedMinutes * .22));
    return merged;
  } catch { return structuredClone(DEFAULT_STATE); }
}

function saveState() {
  state.lastSaved = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function buildInterface() {
  $("#statusPanel").innerHTML = Object.entries(STAT_INFO).map(([key, info]) => `
    <div class="stat" data-stat="${key}">
      <div class="stat-label"><span>${info.icon} ${info.label}</span><b>0%</b></div>
      <div class="stat-track"><div class="stat-fill"></div></div>
    </div>`).join("");
  $("#achievementGrid").innerHTML = Object.entries(achievementInfo).map(([key, info]) => `
    <div class="achievement" data-achievement="${key}">
      <span class="achievement-icon">${info[0]}</span><div><strong>${info[1]}</strong><small>${info[2]}</small></div>
    </div>`).join("");
  createSky();
  buildChatInterface();
  checkChatAchievements();
  render(true);
}

function buildChatInterface() {
  $("#chatCategories").innerHTML = Object.keys(CHAT_CATEGORIES).map(category =>
    `<button data-chat-category="${category}" class="${category === activeChatCategory ? "active" : ""}">${category}</button>`
  ).join("");
  renderChatOptions();
  restoreRecentChat();
  updateChatCounter();
}

function renderChatOptions() {
  $("#chatOptions").innerHTML = CHAT_CATEGORIES[activeChatCategory].map((text, index) =>
    `<button class="chat-option" data-chat-message="${index}">${text}</button>`
  ).join("");
  document.querySelectorAll("[data-chat-category]").forEach(button =>
    button.classList.toggle("active", button.dataset.chatCategory === activeChatCategory)
  );
}

function restoreRecentChat() {
  const area = $("#chatMessages");
  area.innerHTML = '<p class="chat-welcome">CANAL CIFRADO CON AMOR · MENSAJES GUARDADOS</p>';
  (state.chat.recent || []).slice(-6).forEach(item => {
    appendChatBubble("directiva", item.text, false);
    appendChatBubble("reporterito", item.response, false);
  });
  scrollChat();
}

function openChat() {
  restoreRecentChat();
  showChatComposer();
  openModal("chatModal");
}

function appendChatBubble(sender, text, animate = true) {
  const row = document.createElement("div");
  row.className = `chat-bubble-row ${sender}`;
  if (!animate) row.style.animation = "none";
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  bubble.textContent = text;
  const time = document.createElement("small");
  time.textContent = new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
  bubble.appendChild(time);
  if (sender === "reporterito") {
    const avatar = document.createElement("span"); avatar.className = "chat-mini-avatar"; avatar.textContent = "R";
    row.append(avatar, bubble);
  } else row.appendChild(bubble);
  $("#chatMessages").appendChild(row);
  scrollChat();
  return row;
}

function showTyping() {
  const row = document.createElement("div");
  row.className = "chat-bubble-row reporterito"; row.id = "typingIndicator";
  row.innerHTML = '<span class="chat-mini-avatar">R</span><div class="chat-bubble typing-bubble">Reporterito está escribiendo <span class="typing-dots"><i></i><i></i><i></i></span></div>';
  $("#chatMessages").appendChild(row); scrollChat();
}

function scrollChat() { const area = $("#chatMessages"); area.scrollTop = area.scrollHeight; }

function pickChatResponse(text) {
  const allMessages = Object.values(CHAT_CATEGORIES).flat();
  const pairedResponse = REPORTER_RESPONSES[allMessages.indexOf(text)];
  const wasRecentlyUsed = state.chat.recent.some(item => item.text === text);
  if (!wasRecentlyUsed) return pairedResponse;
  const recentResponses = state.chat.recent.map(item => item.response);
  const freshAlternatives = REPORTER_RESPONSES.slice(70).filter(response => !recentResponses.includes(response));
  return randomFrom(freshAlternatives.length ? freshAlternatives : REPORTER_RESPONSES.slice(70));
}

function sendChatMessage(index) {
  if (chatBusy) return;
  const text = CHAT_CATEGORIES[activeChatCategory][index];
  if (!text) return;
  const response = pickChatResponse(text);
  chatBusy = true;
  $("#chatComposer").classList.add("hidden");
  $("#anotherMessageButton").classList.add("hidden");
  appendChatBubble("directiva", text);

  state.chat.totalSent++;
  state.counts.messages++;
  state.chat.recent.push({ text, response });
  state.chat.recent = state.chat.recent.slice(-10);
  const bonuses = { messages: 14, affection: activeChatCategory === "Románticas" ? 8 : 5 };
  if (activeChatCategory === "Ternuritas") bonuses.energy = 6;
  if (activeChatCategory === "Directiva oficial") bonuses.trust = 7;
  if (activeChatCategory === "Coquetas") bonuses.affection += 3;
  if (activeChatCategory === "Especiales") bonuses.trust = 5;
  changeStats(bonuses);
  updateChatCounter(); checkChatAchievements(); render(); saveState();
  showTyping();

  setTimeout(() => {
    $("#typingIndicator")?.remove();
    appendChatBubble("reporterito", response);
    setMessage(response); burstHearts(4, "💬");
    if (Math.random() < .10) beginSpecialConversation();
    else finishChatTurn();
  }, 1000);
}

function beginSpecialConversation() {
  const locked = SPECIAL_CONVERSATIONS.filter(item => !state.chat.unlockedSpecials.includes(item.id));
  pendingSpecial = randomFrom(locked.length ? locked : SPECIAL_CONVERSATIONS);
  const lines = pendingSpecial.trigger.split("\n");
  lines.forEach((line, index) => setTimeout(() => appendChatBubble("reporterito", line), 350 * (index + 1)));
  setTimeout(() => {
    $("#specialReplyOptions").innerHTML = pendingSpecial.options.map((option, index) =>
      `<button data-special-reply="${index}">${option[0]}</button>`
    ).join("");
    $("#specialReplies").classList.remove("hidden");
    scrollChat(); chatBusy = false;
  }, 350 * (lines.length + 1));
}

function answerSpecialConversation(index) {
  if (!pendingSpecial || chatBusy) return;
  const option = pendingSpecial.options[index];
  if (!option) return;
  chatBusy = true;
  appendChatBubble("directiva", option[0]);
  state.chat.totalSent++; state.counts.messages++;
  state.chat.recent.push({ text: option[0], response: "Sistema emocional actualizado: el reporterito guardó esta conversación como recuerdo favorito." });
  state.chat.recent = state.chat.recent.slice(-10);
  changeStats({ messages: 8, affection: 4, ...option[1] });
  if (!state.chat.unlockedSpecials.includes(pendingSpecial.id)) state.chat.unlockedSpecials.push(pendingSpecial.id);
  $("#specialReplies").classList.add("hidden");
  showTyping(); updateChatCounter(); checkChatAchievements(); render(); saveState();
  setTimeout(() => {
    $("#typingIndicator")?.remove();
    appendChatBubble("reporterito", "Sistema emocional actualizado: el reporterito guardó esta conversación como recuerdo favorito.");
    pendingSpecial = null; finishChatTurn();
  }, 1000);
}

function finishChatTurn() {
  chatBusy = false;
  $("#anotherMessageButton").classList.remove("hidden");
  scrollChat();
}

function showChatComposer() {
  pendingSpecial = null; chatBusy = false;
  $("#specialReplies").classList.add("hidden");
  $("#anotherMessageButton").classList.add("hidden");
  $("#chatComposer").classList.remove("hidden");
  renderChatOptions();
}

function updateChatCounter() {
  $("#chatCounter").textContent = `${state.chat.totalSent} ${state.chat.totalSent === 1 ? "mensaje enviado" : "mensajes enviados"}`;
}

function checkChatAchievements() {
  if (state.chat.totalSent >= 15) unlock("eternalChat");
  if (state.chat.totalSent >= 50) unlock("lifetimeMessages");
  if (state.chat.totalSent >= 100) unlock("romanticBibles");
  if (state.chat.unlockedSpecials.length >= SPECIAL_CONVERSATIONS.length) unlock("whatsappPremium");
}

function createSky() {
  const sky = $("#skyEffects");
  sky.innerHTML = Array.from({ length: 34 }, (_, i) => `<i class="sky-speck" style="left:${(i * 37) % 100}%;top:${(i * 61) % 100}%;animation-delay:-${i * .17}s">${i % 3 ? "·" : "✦"}</i>`).join("") +
    Array.from({ length: 9 }, (_, i) => `<i class="sky-heart" style="left:${(i * 23 + 4) % 100}%;animation-delay:-${i * 1.1}s">♥</i>`).join("");
}

function determineMood() {
  const s = state.stats;
  const hour = new Date().getHours();
  const redBars = Object.values(s).filter(value => value < 25).length;
  if (Date.now() < state.daringUntil) return "atrevido";
  if (hour >= 23 || hour < 6) return "dormido";
  if (s.affection >= 100) return "enfermo";
  if (redBars >= 3) return "muy-triste";
  if (s.hugs < 25) return "abrazos";
  if (s.messages < 25) return "esperando";
  if (Object.values(s).every(value => value > 80)) return "enamorado";
  const avg = average();
  if (avg >= 60) return "feliz";
  if (avg >= 40) return "tranquilo";
  return "triste";
}

const moodLabel = mood => ({ enamorado: "ENAMORADO", feliz: "FELIZ", tranquilo: "TRANQUILO", triste: "TRISTE", "muy-triste": "MUY TRISTE", abrazos: "NECESITA ABRAZOS", esperando: "ESPERANDO MENSAJE", dormido: "DORMIDO", enfermo: "ENFERMO DE AMOR", atrevido: "MODO ATREVIDO" }[mood]);
const visualMood = mood => mood === "abrazos" || mood === "esperando" ? "triste" : mood === "enfermo" ? "enamorado" : mood;

function render(forceMessage = false) {
  Object.entries(state.stats).forEach(([key, value]) => {
    const element = document.querySelector(`[data-stat="${key}"]`);
    element.querySelector("b").textContent = `${clamp(value)}%`;
    element.querySelector(".stat-fill").style.width = `${clamp(value)}%`;
    element.classList.toggle("low", value < 30);
    element.classList.toggle("medium", value >= 30 && value < 55);
  });
  const newMood = determineMood();
  if (forceMessage || newMood !== currentMood) setMessage(randomFrom(moodMessages[newMood]));
  currentMood = newMood;
  const viewMood = visualMood(newMood);
  document.body.dataset.mood = viewMood;
  $("#screen").dataset.mood = viewMood;
  $("#statusChip").textContent = moodLabel(newMood);
  $("#loveLevel").textContent = Math.round(average());
  $("#pet").classList.toggle("sad", ["triste", "muy-triste", "abrazos", "esperando"].includes(newMood));
  $("#pet").classList.toggle("sleepy", newMood === "dormido");
  $("#rewardButton").classList.toggle("hidden", !(state.stats.affection > 90 && state.stats.trust > 80 && !state.rewardOpened));
  renderWeather(viewMood);
  renderAchievements();
  checkAchievements();
  saveState();
}

function renderWeather(mood) {
  const layer = $("#weatherLayer");
  if (["triste", "muy-triste"].includes(mood)) {
    if (!layer.querySelector(".rain-drop")) layer.innerHTML = Array.from({ length: 15 }, (_, i) => `<i class="rain-drop" style="left:${i * 7}%;animation-delay:-${i * .09}s"></i>`).join("");
  } else if (mood === "dormido") {
    layer.innerHTML = Array.from({ length: 16 }, (_, i) => `<i class="sky-speck" style="left:${(i * 29) % 100}%;top:${(i * 43) % 75}%">✦</i>`).join("");
  } else if (["feliz", "enamorado"].includes(mood)) {
    layer.innerHTML = Array.from({ length: 8 }, (_, i) => `<i class="sky-heart" style="left:${i * 13}%;animation-delay:-${i}s">♥</i>`).join("");
  } else layer.innerHTML = "";
}

function changeStats(changes) {
  Object.entries(changes).forEach(([key, amount]) => state.stats[key] = clamp(state.stats[key] + amount));
}

const actionMap = {
  hug: () => { changeStats({ hugs: 24, energy: 10 }); state.counts.hugs++; unlock("firstHug"); if (state.counts.hugs >= 10) unlock("spoiled"); react("Abrazo recibido. Sistema calentito.", "🫂"); },
  message: openChat,
  love: () => { changeStats({ affection: 28, trust: 5 }); unlock("teAmo"); react("El reporterito se puso rojo. +28 cariño", "💘"); },
  piojito: () => { changeStats({ affection: 15, hugs: 13, trust: 12 }); state.counts.piojitos++; react("Piojito premium aplicado con éxito.", "✨"); },
  visit: () => { Object.keys(state.stats).forEach(key => state.stats[key] = Math.max(state.stats[key], 96)); unlock("present"); react("¡LA DIRECTIVA ESTÁ AQUÍ!", "🚪", 18); },
  burger: () => { changeStats({ energy: 30, affection: 5 }); unlock("burger"); react("Hamburguesa táctica entregada. +30 energía", "🍔"); },
  reward: openReward
};

function handleAction(action) {
  if (!actionMap[action]) return;
  actionMap[action]();
  render();
}

function react(message, icon = "♥", hearts = 7) {
  setMessage(message);
  $("#pet").classList.remove("jump");
  void $("#pet").offsetWidth;
  $("#pet").classList.add("jump");
  $("#screen").classList.add("flash");
  setTimeout(() => $("#screen").classList.remove("flash"), 450);
  burstHearts(hearts, icon);
}

function burstHearts(count = 8, icon = "♥") {
  const box = $("#heartBurst");
  const rect = $("#pet").getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("i");
    heart.className = "burst-heart";
    heart.textContent = icon;
    heart.style.left = `${rect.left + rect.width / 2}px`; heart.style.top = `${rect.top + rect.height / 2}px`;
    heart.style.setProperty("--x", `${(Math.random() - .5) * 260}px`); heart.style.setProperty("--y", `${-60 - Math.random() * 180}px`); heart.style.setProperty("--r", `${(Math.random() - .5) * 90}deg`);
    box.appendChild(heart); setTimeout(() => heart.remove(), 1500);
  }
}

function setMessage(message) {
  const output = $("#moodMessage");
  output.textContent = "";
  let index = 0;
  clearInterval(messageTimer);
  messageTimer = setInterval(() => { output.textContent += message[index++] || ""; if (index >= message.length) clearInterval(messageTimer); }, 15);
}

function unlock(key) {
  if (state.achievements.includes(key)) return;
  state.achievements.push(key);
  const info = achievementInfo[key];
  toast(info[0], "LOGRO DESBLOQUEADO", info[1]);
  renderAchievements();
}

function renderAchievements() {
  document.querySelectorAll("[data-achievement]").forEach(card => card.classList.toggle("unlocked", state.achievements.includes(card.dataset.achievement)));
}

function checkAchievements() {
  if (Object.values(state.stats).every(value => value === 100)) unlock("perfectDay");
  if (Date.now() - state.startedAt > 12 * 60 * 1000) unlock("survivor");
  if (state.counts.thoughts >= 8) unlock("simp");
  if (state.stats.affection > 90 && state.stats.trust > 80) {
    if (!state.highLoveSince) state.highLoveSince = Date.now();
    if (Date.now() - state.highLoveSince > 4 * 60 * 1000) unlock("speedrun");
  } else state.highLoveSince = null;
}

function toast(icon, title, text) {
  const element = document.createElement("div");
  element.className = "toast";
  element.innerHTML = `<span>${icon}</span><div><b>${title}</b><small>${text}</small></div>`;
  $("#toastStack").appendChild(element);
  setTimeout(() => element.remove(), 3700);
}

const events = [
  { icon: "🍽️", title: "Hambre", text: "El reporterito tiene hambre.", choices: [{ label: "Mandar hamburguesa", result: () => { changeStats({ energy: 30, affection: 5 }); unlock("burger"); react("El reporterito recibió hamburguesa y recuperó energía.", "🍔"); } }] },
  { icon: "📞", title: "Llamada entrante", text: "El celular del reporterito comenzó a sonar con la llamada más bonita del día.", choices: [{ label: "Contestar", result: () => { changeStats({ affection: 30, messages: 20, trust: 10 }); react("El reporterito escuchó su voz y recuperó cariño al instante.", "💞"); } }] },
  { icon: "💌", title: "Carta inesperada", text: "El reporterito encontró una carta inesperada.", choices: [{ label: "Abrir carta", result: () => { changeStats({ affection: 18, energy: 8 }); showLetter("Una carta inesperada", "El reporterito leyó la carta, recibió cariño directo al corazón pixelado y se quedó sonriendo durante demasiado tiempo."); } }] },
  { icon: "⚠️", title: "Alerta emocional", text: "El reporterito sintió que algo estaba raro.", choices: [
    { label: "Escuchar con calma", result: () => { changeStats({ trust: 40 }); react("El reporterito respiró, escuchó y ganó confianza.", "💚"); } },
    { label: "Ponerse dramático", danger: true, result: () => { changeStats({ trust: -20, affection: -5 }); react("El reporterito se puso intensito y perdió inteligencia emocional.", "💥", 4); } }
  ] },
  { icon: "💋", title: "Bono de besitos", text: "Alerta pixelada: el reporterito encontró un bono extraordinario de amor.", choices: [{ label: "Recibir bono", result: () => { state.stats.affection = 100; changeStats({ hugs: 18, energy: 15 }); react("Sistema emocional actualizado: el reporterito recibió besitos imaginarios y recuperó felicidad.", "💋", 14); } }] }
];

function showRandomEvent() {
  if (currentEvent || document.visibilityState === "hidden" || !$("#chatModal").classList.contains("hidden")) return;
  currentEvent = randomFrom(events);
  $("#eventIcon").textContent = currentEvent.icon;
  $("#eventTitle").textContent = currentEvent.title;
  $("#eventText").textContent = currentEvent.text;
  $("#eventActions").innerHTML = currentEvent.choices.map((choice, index) => `<button data-choice="${index}" class="${choice.danger ? "danger" : ""}">${choice.label}</button>`).join("");
  openModal("eventModal");
}

function resolveEvent(index) {
  if (!currentEvent) return;
  const choice = currentEvent.choices[index];
  closeModal("eventModal");
  currentEvent = null;
  choice.result(); render();
}

function openReward() {
  state.rewardOpened = true;
  showLetter("Recompensa secreta", "El reporterito ha desbloqueado una recompensa secreta: besitos ilimitados imaginarios. Gracias por cuidarlo, quererlo y hacerlo sobrevivir otro día. Este reporterito vive más bonito porque existe usted.");
  burstHearts(20, "♥"); render();
}

function showLetter(title, text) {
  $("#letterTitle").textContent = title; $("#letterText").textContent = text; openModal("letterModal");
}
function openModal(id) { $("#" + id).classList.remove("hidden"); }
function closeModal(id) { $("#" + id).classList.add("hidden"); }

function tapPet() {
  state.petTaps++;
  react(randomFrom(["El reporterito recibió una caricia digital.", "Je. La directiva lo tocó.", "El reporterito intenta mantener la compostura."]), "♥", 3);
  if (state.petTaps >= 7 && state.stats.affection > 70) {
    state.petTaps = 0; state.daringUntil = Date.now() + 25000;
    toast("🚨", "ESTADO RARO", "Modo atrevido desbloqueado");
  }
  render();
}

function updateClock() {
  const now = new Date();
  $("#clock").textContent = now.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
  $("#dayCounter").textContent = `DÍA ${Math.max(1, Math.floor((Date.now() - state.startedAt) / 86400000) + 1)}`;
}

function decay() {
  const rates = { hugs: -.8, affection: -.45, messages: -.75, energy: -.6, trust: -.25 };
  changeStats(rates); render();
}

document.addEventListener("click", event => {
  const actionButton = event.target.closest("[data-action]");
  if (actionButton) handleAction(actionButton.dataset.action);
  const choiceButton = event.target.closest("[data-choice]");
  if (choiceButton) resolveEvent(Number(choiceButton.dataset.choice));
  const closeButton = event.target.closest("[data-close]");
  if (closeButton) closeModal(closeButton.dataset.close);
  const categoryButton = event.target.closest("[data-chat-category]");
  if (categoryButton && !chatBusy) { activeChatCategory = categoryButton.dataset.chatCategory; renderChatOptions(); }
  const chatMessageButton = event.target.closest("[data-chat-message]");
  if (chatMessageButton) sendChatMessage(Number(chatMessageButton.dataset.chatMessage));
  const specialReplyButton = event.target.closest("[data-special-reply]");
  if (specialReplyButton) answerSpecialConversation(Number(specialReplyButton.dataset.specialReply));
});

$("#pet").addEventListener("click", tapPet);
$("#helpButton").addEventListener("click", () => openModal("helpModal"));
$("#anotherMessageButton").addEventListener("click", showChatComposer);
document.querySelectorAll(".modal-backdrop").forEach(modal => modal.addEventListener("click", event => { if (event.target === modal && modal.id !== "eventModal") closeModal(modal.id); }));
document.addEventListener("keydown", event => { if (event.key === "Escape") document.querySelectorAll(".modal-backdrop:not(.hidden)").forEach(modal => { if (modal.id !== "eventModal") closeModal(modal.id); }); });
window.addEventListener("beforeunload", saveState);

buildInterface(); updateClock();
setInterval(updateClock, 30000);
setInterval(decay, 20000);
setInterval(() => {
  if (!currentEvent) {
    setMessage(randomFrom(ambientMessages)); state.counts.thoughts++; checkAchievements(); saveState();
  }
}, 24000);
setTimeout(showRandomEvent, 35000);
setInterval(showRandomEvent, 70000 + Math.random() * 25000);
