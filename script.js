const lines = [
  "朝起きたらね、まず寝ぐせに今日の予定を聞くんですよ。",
  "健康のために階段を見つめてたら、気持ちだけ二階に着きました。",
  "財布が軽い日はね、心も軽いってことにしてます。",
  "予定表が真っ白だと、逆に芸術作品みたいでしょ。",
  "真面目な顔をしてる時ほど、だいたい昼ごはんのこと考えてます。",
  "努力は大事ですよ。僕は努力して、努力しない方法を探してます。",
  "雨の日は傘を持つでしょ。晴れの日は見栄を張るんです。",
  "若さの秘訣ですか。鏡を見る時間を短くすることですね。",
  "急いでる時ほど、靴ひもって人生相談してきますよね。",
  "今日の目標は、昨日の自分に軽く会釈するくらいで十分です。",
  "コーヒーを飲むと目が覚めますね。飲まなくても、締切で覚めますけど。",
  "難しい話はね、うなずく角度でだいたい乗り切れます。"
];

const lineElement = document.querySelector("#line");
const nextButton = document.querySelector("#nextButton");

let currentIndex = 0;

function showNextLine() {
  let nextIndex = currentIndex;

  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * lines.length);
  }

  currentIndex = nextIndex;
  lineElement.textContent = lines[currentIndex];
}

nextButton.addEventListener("click", showNextLine);
