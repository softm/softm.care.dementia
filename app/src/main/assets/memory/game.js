"use strict";
const activities = [
  ["시장 바구니", ["🍎 사과", "🥕 당근", "🍚 쌀밥"], ["🍇 포도", "🍞 식빵"], "시장에 가면 꼭 사 오는 것은 무엇인가요?"],
  ["비 오는 날", ["☂️ 우산", "👢 장화", "🧥 외투"], ["🧤 장갑", "👒 모자"], "비 오는 날에는 어떤 소리를 듣기 좋아하세요?"],
  ["부엌 서랍", ["🥄 숟가락", "🍴 포크", "🥢 젓가락"], ["🪥 칫솔", "✂️ 가위"], "가족과 함께 먹었던 음식 중 무엇이 떠오르세요?"],
  ["봄나들이", ["🍱 도시락", "🌷 튤립", "📷 사진기"], ["⏰ 시계", "✏️ 연필"], "다시 한 번 가 보고 싶은 나들이 장소가 있나요?"],
  ["과일 가게", ["🍌 바나나", "🍑 복숭아", "🍉 수박"], ["🍋 레몬", "🍓 딸기"], "여름이면 어떤 과일을 가장 즐겨 드셨나요?"],
  ["책상 위", ["📖 책", "✏️ 연필", "📏 자"], ["🔑 열쇠", "🥣 그릇"], "누군가에게 손편지를 쓴다면 어떤 말을 전하고 싶으세요?"],
  ["겨울 외출", ["🧤 장갑", "🧣 목도리", "🥾 신발"], ["🕶️ 선글라스", "👜 가방"], "추운 날 집에 들어오면 무엇부터 하셨나요?"]
];
const byId = id => document.getElementById(id);
const today = new Date();
const weekday = today.getDay();
const [theme, items, others, question] = activities[weekday];
const target = items[weekday % items.length];
const choices = others.slice();
choices.splice((weekday + 1) % 3, 0, target);
function show(id) {
  for (const section of document.querySelectorAll("section")) section.hidden = section.id !== id;
  byId(id).querySelector("h1").focus();
}
function dayKey(date) {
  return "memory-day-" + [date.getFullYear(),date.getMonth()+1,date.getDate()].join("-");
}
function finish() {
  byId("talk").textContent = question;
  try {
    localStorage.setItem(dayKey(today), "1");
    const played = [];
    for (let offset = 6; offset >= 0; offset--) {
      const date = new Date(today);
      date.setDate(date.getDate() - offset);
      if (localStorage.getItem(dayKey(date))) played.push((date.getMonth()+1) + "월 " + date.getDate() + "일");
    }
    byId("history").textContent = played.join(" · ");
  } catch {
    byId("history").textContent = "이 기기에서 참여 기록을 저장할 수 없어요.";
  }
  show("done");
}
byId("theme").textContent = theme + "에 어울리는 그림 세 가지를 천천히 살펴보세요.";
for (const item of items) {
  const card = document.createElement("div");
  card.className = "item";
  const [icon, name] = item.split(" ");
  const picture = document.createElement("b");
  picture.setAttribute("aria-hidden", "true");
  picture.textContent = icon;
  card.append(picture, document.createTextNode(name));
  byId("items").appendChild(card);
}
for (const choice of choices) {
  const button = document.createElement("button");
  button.textContent = choice;
  button.onclick = () => {
    if (choice === target) finish();
    else byId("feedback").textContent = "다른 물건도 살펴보세요. 그림을 다시 볼 수 있어요.";
  };
  byId("choices").appendChild(button);
}
byId("ready").onclick = () => { byId("feedback").textContent = ""; show("quiz"); };
byId("again").onclick = byId("repeat").onclick = () => show("look");
