const rhymeBank = [
  "未来",
  "期待",
  "時代",
  "誓い",
  "願い",
  "出会い",
  "世界",
  "正解",
  "展開",
  "限界",
  "再開",
  "都会",
  "後悔",
  "爽快",
  "音階",
  "大体",
  "問題",
  "存在",
  "状態",
  "招待",
  "勝敗",
  "商売",
  "乾杯",
  "心配",
  "先輩",
  "失敗",
  "いっぱい",
  "突破",
  "葉っぱ",
  "ラッパ",
  "真っ赤",
  "発火",
  "結果",
  "変化",
  "天下",
  "進化",
  "文化",
  "参加",
  "感謝",
  "反射",
  "電車",
  "連射",
  "描写",
  "発車",
  "勝者",
  "感情",
  "表情",
  "登場",
  "現状",
  "天井",
  "炎上",
  "向上",
  "友情",
  "通常",
  "想像",
  "構造",
  "映像",
  "製造",
  "登場",
  "愛情",
  "才能",
  "内容",
  "太陽",
  "最高",
  "開放",
  "解答",
  "街灯",
  "対抗",
  "栄光",
  "抵抗",
  "成功",
  "生活",
  "計画",
  "性格",
  "明確",
  "感覚",
  "音楽",
  "文学",
  "哲学",
  "誘惑",
  "検索",
  "選択",
  "到着",
  "愛着",
  "決着",
  "粘着",
  "圧着",
  "静寂",
  "衝撃",
  "攻撃",
  "目的",
  "無敵",
  "素敵",
  "刺激",
  "奇跡",
  "履歴",
  "利益",
  "景色",
  "知識",
  "意識",
  "形式",
  "現実",
  "休日",
  "充実",
  "真実",
  "確実",
  "秘密",
  "技術",
  "美術",
  "手術",
  "記述",
  "魔術",
  "孤独",
  "速度",
  "温度",
  "角度",
  "態度",
  "濃度",
  "夜空",
  "心",
  "ところ",
  "音色",
  "迷路",
  "回路",
  "進路",
  "ヒーロー",
  "昨日",
  "希望",
  "理想",
  "思想",
  "疾走",
  "予想",
  "妄想",
  "幻想",
  "乾燥",
  "感動",
  "行動",
  "衝動",
  "王道",
  "堂々",
  "上等",
  "本当",
  "葛藤"
];

const kanaMap = new Map([
  ["あ", "a"],
  ["い", "i"],
  ["う", "u"],
  ["え", "e"],
  ["お", "o"],
  ["か", "a"],
  ["き", "i"],
  ["く", "u"],
  ["け", "e"],
  ["こ", "o"],
  ["さ", "a"],
  ["し", "i"],
  ["す", "u"],
  ["せ", "e"],
  ["そ", "o"],
  ["た", "a"],
  ["ち", "i"],
  ["つ", "u"],
  ["て", "e"],
  ["と", "o"],
  ["な", "a"],
  ["に", "i"],
  ["ぬ", "u"],
  ["ね", "e"],
  ["の", "o"],
  ["は", "a"],
  ["ひ", "i"],
  ["ふ", "u"],
  ["へ", "e"],
  ["ほ", "o"],
  ["ま", "a"],
  ["み", "i"],
  ["む", "u"],
  ["め", "e"],
  ["も", "o"],
  ["や", "a"],
  ["ゆ", "u"],
  ["よ", "o"],
  ["ら", "a"],
  ["り", "i"],
  ["る", "u"],
  ["れ", "e"],
  ["ろ", "o"],
  ["わ", "a"],
  ["を", "o"],
  ["ん", "n"],
  ["が", "a"],
  ["ぎ", "i"],
  ["ぐ", "u"],
  ["げ", "e"],
  ["ご", "o"],
  ["ざ", "a"],
  ["じ", "i"],
  ["ず", "u"],
  ["ぜ", "e"],
  ["ぞ", "o"],
  ["だ", "a"],
  ["ぢ", "i"],
  ["づ", "u"],
  ["で", "e"],
  ["ど", "o"],
  ["ば", "a"],
  ["び", "i"],
  ["ぶ", "u"],
  ["べ", "e"],
  ["ぼ", "o"],
  ["ぱ", "a"],
  ["ぴ", "i"],
  ["ぷ", "u"],
  ["ぺ", "e"],
  ["ぽ", "o"],
  ["ー", "-"]
]);

const knownReadings = {
  未来: "みらい",
  期待: "きたい",
  時代: "じだい",
  誓い: "ちかい",
  願い: "ねがい",
  出会い: "であい",
  世界: "せかい",
  正解: "せいかい",
  展開: "てんかい",
  限界: "げんかい",
  再開: "さいかい",
  都会: "とかい",
  後悔: "こうかい",
  爽快: "そうかい",
  音階: "おんかい",
  大体: "だいたい",
  問題: "もんだい",
  存在: "そんざい",
  状態: "じょうたい",
  招待: "しょうたい",
  勝敗: "しょうはい",
  商売: "しょうばい",
  乾杯: "かんぱい",
  心配: "しんぱい",
  先輩: "せんぱい",
  失敗: "しっぱい",
  いっぱい: "いっぱい",
  突破: "とっぱ",
  葉っぱ: "はっぱ",
  ラッパ: "らっぱ",
  真っ赤: "まっか",
  発火: "はっか",
  結果: "けっか",
  変化: "へんか",
  天下: "てんか",
  進化: "しんか",
  文化: "ぶんか",
  参加: "さんか",
  感謝: "かんしゃ",
  反射: "はんしゃ",
  電車: "でんしゃ",
  連射: "れんしゃ",
  描写: "びょうしゃ",
  発車: "はっしゃ",
  勝者: "しょうしゃ",
  感情: "かんじょう",
  表情: "ひょうじょう",
  登場: "とうじょう",
  現状: "げんじょう",
  天井: "てんじょう",
  炎上: "えんじょう",
  向上: "こうじょう",
  友情: "ゆうじょう",
  通常: "つうじょう",
  想像: "そうぞう",
  構造: "こうぞう",
  映像: "えいぞう",
  製造: "せいぞう",
  愛情: "あいじょう",
  才能: "さいのう",
  内容: "ないよう",
  太陽: "たいよう",
  最高: "さいこう",
  開放: "かいほう",
  解答: "かいとう",
  街灯: "がいとう",
  対抗: "たいこう",
  栄光: "えいこう",
  抵抗: "ていこう",
  成功: "せいこう",
  生活: "せいかつ",
  計画: "けいかく",
  性格: "せいかく",
  明確: "めいかく",
  感覚: "かんかく",
  音楽: "おんがく",
  文学: "ぶんがく",
  哲学: "てつがく",
  誘惑: "ゆうわく",
  検索: "けんさく",
  選択: "せんたく",
  到着: "とうちゃく",
  愛着: "あいちゃく",
  決着: "けっちゃく",
  粘着: "ねんちゃく",
  圧着: "あっちゃく",
  静寂: "せいじゃく",
  衝撃: "しょうげき",
  攻撃: "こうげき",
  目的: "もくてき",
  無敵: "むてき",
  素敵: "すてき",
  刺激: "しげき",
  奇跡: "きせき",
  履歴: "りれき",
  利益: "りえき",
  景色: "けしき",
  知識: "ちしき",
  意識: "いしき",
  形式: "けいしき",
  現実: "げんじつ",
  休日: "きゅうじつ",
  充実: "じゅうじつ",
  真実: "しんじつ",
  確実: "かくじつ",
  秘密: "ひみつ",
  技術: "ぎじゅつ",
  美術: "びじゅつ",
  手術: "しゅじゅつ",
  記述: "きじゅつ",
  魔術: "まじゅつ",
  孤独: "こどく",
  速度: "そくど",
  温度: "おんど",
  角度: "かくど",
  態度: "たいど",
  濃度: "のうど",
  夜空: "よぞら",
  心: "こころ",
  ところ: "ところ",
  音色: "ねいろ",
  迷路: "めいろ",
  回路: "かいろ",
  進路: "しんろ",
  ヒーロー: "ひーろー",
  昨日: "きのう",
  希望: "きぼう",
  理想: "りそう",
  思想: "しそう",
  疾走: "しっそう",
  予想: "よそう",
  妄想: "もうそう",
  幻想: "げんそう",
  乾燥: "かんそう",
  感動: "かんどう",
  行動: "こうどう",
  衝動: "しょうどう",
  王道: "おうどう",
  堂々: "どうどう",
  上等: "じょうとう",
  本当: "ほんとう",
  葛藤: "かっとう"
};

const styles = {
  cool: [
    ["{seed}を背負って進む", "夜の街でも光る{a}"],
    ["迷いを切って踏む", "胸の奥まで響く{b}"],
    ["言葉で上げる温度", "明日へつなげる{c}"],
    ["止まらないこの足音", "最後に決める{d}"]
  ],
  street: [
    ["{seed}から始まる合図", "ビートに乗せて叫ぶ{a}"],
    ["角を曲がれば勝負", "マイクでつかむ{b}"],
    ["汗とライトの交差点", "胸に刻んだ{c}"],
    ["一歩で変える空気", "ここで鳴らす{d}"]
  ],
  soft: [
    ["{seed}をそっと抱いて", "小さく光る{a}"],
    ["遠回りでもいい", "心に残る{b}"],
    ["風が運ぶリズム", "今日を包む{c}"],
    ["明日へ渡す声", "やさしく揺れる{d}"]
  ]
};

const seedInput = document.querySelector("#seedInput");
const styleSelect = document.querySelector("#styleSelect");
const form = document.querySelector("#rhymeForm");
const rhymeWords = document.querySelector("#rhymeWords");
const tailLabel = document.querySelector("#tailLabel");
const verse = document.querySelector("#verse");

function normalizeKana(text) {
  return text
    .trim()
    .replace(/[ァ-ン]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/[^\u3041-\u3096ーん]/g, "");
}

function toVowelTail(word) {
  const reading = knownReadings[word] || normalizeKana(word);
  const vowels = [...reading]
    .map((char) => kanaMap.get(char) || "")
    .filter(Boolean)
    .join("")
    .replaceAll("-", "");

  return vowels.slice(-3) || word.slice(-2);
}

function scoreRhyme(seed, word) {
  const seedTail = toVowelTail(seed);
  const wordTail = toVowelTail(word);
  let score = 0;

  for (let i = 1; i <= Math.min(seedTail.length, wordTail.length); i += 1) {
    if (seedTail.at(-i) === wordTail.at(-i)) {
      score += i * 2;
    } else {
      break;
    }
  }

  if (word.endsWith(seed.slice(-1))) {
    score += 2;
  }

  if (word === seed) {
    score -= 4;
  }

  return score;
}

function pickRhymes(seed) {
  return rhymeBank
    .map((word) => ({ word, score: scoreRhyme(seed, word) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.word.localeCompare(b.word, "ja"))
    .slice(0, 8)
    .map((item) => item.word);
}

function buildVerse(seed, words, styleName) {
  const selectedStyle = styles[styleName];
  const chosen = [...words, seed, "最高", "感情", "希望"];

  return selectedStyle.map((pair, index) => {
    const word = chosen[index] || seed;
    const nextWord = chosen[index + 1] || word;
    return pair[index % 2]
      .replace("{seed}", seed)
      .replace("{a}", word)
      .replace("{b}", nextWord)
      .replace("{c}", word)
      .replace("{d}", nextWord);
  });
}

function render() {
  const seed = seedInput.value.trim() || "未来";
  const words = pickRhymes(seed);
  const displayWords = words.length > 0 ? words : ["期待", "時代", "願い", "世界"];
  const bars = buildVerse(seed, displayWords, styleSelect.value);

  tailLabel.textContent = toVowelTail(seed);
  rhymeWords.replaceChildren(
    ...displayWords.map((word) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = word;
      return chip;
    })
  );
  verse.replaceChildren(
    ...bars.map((bar) => {
      const line = document.createElement("p");
      line.className = "bar";
      line.textContent = bar;
      return line;
    })
  );
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

seedInput.addEventListener("input", render);
styleSelect.addEventListener("change", render);

render();
