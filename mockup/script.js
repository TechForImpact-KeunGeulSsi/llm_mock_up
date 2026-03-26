const screens = [...document.querySelectorAll(".screen")];
const stageSteps = [...document.querySelectorAll(".stage-step")];
const progressFill = document.getElementById("progress-fill");
const progressLabel = document.getElementById("progress-label");
const screenTitle = document.getElementById("screen-title");
const celebrationCard = document.getElementById("celebration-card");
const celebrationBadge = document.getElementById("celebration-badge");
const celebrationTitle = document.getElementById("celebration-title");
const celebrationText = document.getElementById("celebration-text");
const mascotMessage = document.getElementById("mascot-message");
const draftInput = document.getElementById("draft-input");
const draftNext = document.getElementById("draft-next");
const polishButton = document.getElementById("polish-button");
const rawCopy = document.getElementById("raw-copy");
const refinedCopy = document.getElementById("refined-copy");
const slideThumbs = [...document.querySelectorAll(".slide-thumb")];
const slideTitle = document.getElementById("slide-title");
const slideBody = document.getElementById("slide-body");
const slideNote = document.getElementById("slide-note");
const micButton = document.getElementById("mic-button");
const waveRow = document.getElementById("wave-row");
const voiceStatus = document.getElementById("voice-status");
const answerButton = document.getElementById("answer-button");
const answerInput = document.getElementById("answer-input");
const rehearsalLog = document.getElementById("rehearsal-log");
const questionTitle = document.getElementById("question-title");
const questionHint = document.getElementById("question-hint");

const screenMeta = [
  {
    title: "1. 주제 선택",
    mascot: "가장 궁금한 질문을 누르면 발표 여행이 시작돼.",
  },
  {
    title: "2. 개념 이해",
    mascot: "읽고 나면 꼭 네 말로 다시 설명해야 해. 외우기 금지!",
  },
  {
    title: "3. 내 말 설명",
    mascot: "짧고 쉬운 문장으로 써도 좋아. 친구에게 말하듯 적어봐.",
  },
  {
    title: "4. 문장 비교",
    mascot: "내가 대신 새로 쓴 게 아니라, 네 문장을 더 또렷하게 만든 거야.",
  },
  {
    title: "5. 슬라이드 정리",
    mascot: "슬라이드는 정답 종이가 아니라, 발표 순서를 도와주는 지도야.",
  },
  {
    title: "6. 발표 리허설",
    mascot: "질문이 어렵게 느껴지면 힌트를 보고 다시 말해도 괜찮아.",
  },
  {
    title: "7. 피드백 + 리플렉션",
    mascot: "오늘 막힌 지점을 알았으니, 다음 발표는 더 쉬워질 거야.",
  },
];

const celebrations = {
  "0->1": {
    badge: "1단계 완료",
    title: "블랙홀 미션 시작!",
    text: "첫 주제를 골랐어. 이제 쉬운 설명을 읽고 네 말로 바꿔보자.",
  },
  "3->4": {
    badge: "2단계 완료",
    title: "네 문장을 지켰어",
    text: "이제 그 설명을 발표 흐름으로 5장 슬라이드에 담아볼 차례야.",
  },
  "4->5": {
    badge: "3단계 완료",
    title: "발표 준비 완료",
    text: "이제 코코의 질문을 듣고, 네 말로 다시 설명해보자.",
  },
  "5->6": {
    badge: "4단계 완료",
    title: "리허설 성공",
    text: "어떤 질문에서 막혔는지 정리했어. 다음 목표를 골라보자.",
  },
};

const slideData = [
  {
    title: "블랙홀은 우주에서 아주 세게 끌어당기는 곳이야.",
    body: "발표 시작에서는 친구들이 바로 이해할 수 있게 “깊은 우주 구덩이 같은 곳”이라고 말해보자.",
    note: "첫 장은 멋진 말보다 짧은 소개가 중요해. 네 비유를 먼저 말하면 좋아.",
  },
  {
    title: "아주 무거운 별이 무너지면 블랙홀이 될 수 있어.",
    body: "별이 스스로 버티기 어려워지면 점점 안쪽으로 무너지면서 엄청 빽빽해져.",
    note: "손으로 공을 꽉 누르는 모습처럼 ‘작아지지만 더 무거운 느낌’을 설명해보자.",
  },
  {
    title: "빛도 빠져나오기 어려워서 블랙홀이 까맣게 보여.",
    body: "우리는 빛이 눈에 들어와야 무언가를 볼 수 있어. 그런데 블랙홀 근처의 빛은 나오기 어려워.",
    note: "손전등 빛이 밖으로 못 나오는 상상을 도와주면 더 쉬워져.",
  },
  {
    title: "우리는 주변 별과 빛의 움직임을 보고 블랙홀을 짐작해.",
    body: "직접 보이지 않아도, 가까운 별이 이상하게 빨리 돌거나 휘어지는 모습을 보고 알아낼 수 있어.",
    note: "안 보이는 바람을 나뭇잎 움직임으로 알 수 있다는 비유와 비슷해.",
  },
  {
    title: "친구들은 블랙홀 근처에서 무엇이 가장 신기할까?",
    body: "마지막 장에서는 질문을 던져서 발표를 대화처럼 끝내보자.",
    note: "질문 슬라이드는 정답을 묻기보다 친구 생각을 끌어내는 문장이 좋아.",
  },
];

let currentScreen = 0;
let listening = false;
let followUpAsked = false;

function showScreen(index) {
  currentScreen = Math.max(0, Math.min(index, screens.length - 1));

  screens.forEach((screen, idx) => {
    screen.classList.toggle("is-visible", idx === currentScreen);
  });

  const meta = screenMeta[currentScreen];
  screenTitle.textContent = meta.title;
  mascotMessage.textContent = meta.mascot;
  progressLabel.textContent = `${currentScreen + 1} / ${screens.length} 화면`;
  progressFill.style.width = `${((currentScreen + 1) / screens.length) * 100}%`;

  const currentStage = Number(screens[currentScreen].dataset.stage);
  stageSteps.forEach((step, idx) => {
    const stageIndex = idx + 1;
    step.classList.toggle("is-active", stageIndex === currentStage);
    step.classList.toggle("is-complete", stageIndex < currentStage);
  });

  document.getElementById("prev-button").disabled = currentScreen === 0;
  document.getElementById("next-button").disabled = currentScreen === screens.length - 1;
}

function maybeShowCelebration(from, to) {
  const key = `${from}->${to}`;
  if (!celebrations[key]) {
    return;
  }

  const { badge, title, text } = celebrations[key];
  celebrationBadge.textContent = badge;
  celebrationTitle.textContent = title;
  celebrationText.textContent = text;
  celebrationCard.classList.add("is-visible");
  celebrationCard.setAttribute("aria-hidden", "false");

  window.setTimeout(() => {
    celebrationCard.classList.remove("is-visible");
    celebrationCard.setAttribute("aria-hidden", "true");
  }, 1500);
}

function nextScreen() {
  if (currentScreen >= screens.length - 1) {
    return;
  }

  const next = currentScreen + 1;
  maybeShowCelebration(currentScreen, next);
  showScreen(next);
}

function prevScreen() {
  if (currentScreen <= 0) {
    return;
  }

  showScreen(currentScreen - 1);
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", nextScreen);
});

document.querySelectorAll("[data-prev]").forEach((button) => {
  button.addEventListener("click", prevScreen);
});

document.getElementById("prev-button").addEventListener("click", prevScreen);
document.getElementById("next-button").addEventListener("click", nextScreen);

document.querySelector("[data-reset]").addEventListener("click", () => {
  showScreen(0);
});

draftInput.addEventListener("input", () => {
  const hasText = draftInput.value.trim().length > 0;
  draftNext.disabled = !hasText;
  rawCopy.textContent = draftInput.value.trim();
});

polishButton.addEventListener("click", () => {
  const rawText = draftInput.value.trim();
  rawCopy.textContent = rawText;
  refinedCopy.textContent = rawText
    .replace("엄청 힘이 센 곳", "아주 세게 끌어당기는 곳")
    .replace("빨려 들어갈 만큼", "빠져나오기 어려울 만큼")
    .replace("저는 블랙홀이", "저는 블랙홀이")
    .replace("같다고 생각해요.", "같다고 설명하고 싶어요.");
});

slideThumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    slideThumbs.forEach((item) => item.classList.remove("is-active"));
    thumb.classList.add("is-active");

    slideTitle.textContent = slideData[index].title;
    slideBody.textContent = slideData[index].body;
    slideNote.textContent = slideData[index].note;
  });
});

micButton.addEventListener("click", () => {
  listening = !listening;
  micButton.classList.toggle("is-listening", listening);
  waveRow.classList.toggle("is-active", listening);
  voiceStatus.textContent = listening ? "듣는 중..." : "탭해서 듣기 시작";
});

answerButton.addEventListener("click", () => {
  const response = answerInput.value.trim();
  if (!response) {
    return;
  }

  const studentEntry = document.createElement("div");
  studentEntry.className = "log-entry is-student";
  studentEntry.innerHTML = `<strong>나</strong><p>${response}</p>`;
  rehearsalLog.appendChild(studentEntry);

  if (!followUpAsked) {
    const aiEntry = document.createElement("div");
    aiEntry.className = "log-entry is-ai";
    aiEntry.innerHTML =
      "<strong>코코</strong><p>그럼 우리가 블랙홀을 직접 못 봐도 있다는 걸 어떻게 알 수 있어?</p>";
    rehearsalLog.appendChild(aiEntry);
    questionTitle.textContent = "우리가 블랙홀을 못 봐도 있다는 걸 어떻게 알 수 있어?";
    questionHint.textContent =
      "코코 힌트: 주변 별의 움직임이 달라지는 모습을 예로 들어보자.";
    followUpAsked = true;
  }

  rehearsalLog.scrollTop = rehearsalLog.scrollHeight;
  listening = false;
  micButton.classList.remove("is-listening");
  waveRow.classList.remove("is-active");
  voiceStatus.textContent = "답변이 기록됐어";
});

document.querySelectorAll(".toggle-choice").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".toggle-choice").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
  });
});

draftNext.disabled = draftInput.value.trim().length === 0;
showScreen(0);
