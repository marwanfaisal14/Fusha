const activities = {
  5: {
    low: [
      ["🌬️", "تنفّس على مهلك", "خذ شهيقًا لأربع عدّات، وطلّع النفس بهدوء. كررها كم مرة وخلي كتافك ترتاح."],
      ["🫖", "اشرب موية بوعي", "صب لك موية باردة. اشربها شوي شوي، بعيد عن الشاشة، ولاحظ كيف جسمك يصحصح."],
      ["🌿", "غيّر المشهد", "قم وقف عند الشباك. دور بعينك على ثلاثة أشياء خضراء، وخذ نفسًا طويلًا."]
    ],
    mid: [["🚶", "لفة قصيرة", "تمشّ شوي حول المكان. بلا هدف ولا سرعة؛ بس حركة خفيفة تغيّر جوّك."], ["🎵", "أغنية واحدة", "شغّل أغنية تحبها واسمعها للآخر من غير ما تسوي شي ثاني."], ["🧘", "فكّ شدّك", "مدّ ذراعيك لفوق، لف رقبتك بلطف، وافرد أصابعك. دقيقة لجسمك تكفي."]],
    high: [["💃", "حرّك جسمك", "حط أغنية سريعة وتحرك على كيفك. ما في خطوات صح؛ في حركة تضحكك وبس."], ["☀️", "اطلع للضو", "امشِ برا شوي وخلي الشمس تلمس وجهك. انتبه للمكان حواليك بدل قائمة مهامك."], ["🪴", "رتّب زاوية", "اختار مساحة صغيرة جدًا ورتبها على ذوقك. توقف أول ما يخلص المؤقت."]]
  },
  15: {
    low: [["☁️", "استراحة بلا شاشة", "حط جوالك بعيد، تمدد أو اجلس بمكان مريح. ما تحتاج تنجز شي في ربع الساعة هذا."], ["🍵", "مشروب على رواق", "حضّر قهوتك أو شايك، واجلس تشربه من غير استعجال. خلك حاضر مع الطعم والريحة."], ["📖", "اقرأ كم صفحة", "افتح كتابًا أو مقالًا خفيفًا واقرأ للمتعة، بدون هدف تكمل فصلًا كاملًا."]],
    mid: [["🚶‍♂️", "امشِ بلا وجهة", "اطلع تمشّى في شارع قريب. لاحظ تفاصيل ما كنت منتبه لها، وارجع وقت ما تحب."], ["✍️", "فضفض على ورقة", "اكتب كل اللي يدور براسك لمدة عشر دقايق. لا ترتب الكلام ولا تحاول تحله."], ["🎧", "حلقة قصيرة", "اسمع مقطعًا أو بودكاست تحبه وأنت جالس بمكان مريح. خلي الباقي ينتظر."]],
    high: [["🧺", "نزهة مصغّرة", "خذ فاكهة أو سناك وروح اجلس في الهواء الطلق. اعتبرها موعدًا بسيطًا مع نفسك."], ["🖍️", "ارسم بلا خطة", "جيب ورقة وارسم أي شي يخطر لك. الفكرة مو النتيجة؛ الفكرة إنك تجرّب."], ["🪴", "اعتنِ بنبتة", "اسقِ نبتة أو ازرع شتلة صغيرة. اشتغل بيدك وخلي تركيزك في اللحظة."]]
  },
  30: {
    low: [["🛋️", "قيلولة خفيفة", "اضبط المؤقّت لعشرين دقيقة، سكّر عيونك وخذ راحة. حتى لو ما نمت، جسمك يستفيد."], ["🧴", "روتين يريحك", "اغسل وجهك، استخدم مرطبك المفضل، واجلس شوي في هدوء مع مشروب بارد."], ["🌧️", "اسمع صوت هادي", "شغّل أصوات مطر أو طبيعة، واجلس أو تمدد. ما عليك من شي إلا إنك ترتاح."]],
    mid: [["🍳", "سوّ لك شي تحبه", "حضّر سناك بسيط أو وجبة خفيفة، ورتبها بطريقة تفرحك. كل بعيد عن المكتب."], ["📷", "مهمة تصوير لطيفة", "تمشّ وصوّر خمسة أشياء لونها يعجبك. شوف الحي كأنك تزوره أول مرة."], ["🧩", "حلّ لغز", "افتح سودوكو أو لعبة كلمات خفيفة. خلّ عقلك يلعب بدل ما يخطط."]],
    high: [["🌱", "ازرع شي صغير", "جهز أصيصًا وبذورًا أو شتلة، وابدأ مشروعًا أخضر صغيرًا. التراب يغيّر المزاج."], ["🗺️", "استكشف مكانًا جديدًا", "اختار كافيه أو ممشى قريب ما زرته، وروح له على رجلك إذا تقدر."], ["🥗", "جرّب وصفة سهلة", "اختار مكوّنين أو ثلاثة وسوّ سناك جديد. خذ وقتك وخلي التجربة ممتعة."]]
  }
};
const minutesLabels = {5:"٥ دقايق",15:"١٥ دقيقة",30:"نص ساعة"};
const energyLabels = {low:"على الهادي",mid:"عادي",high:"نشيط"};
let minutes = 15, energy = "low", lastIndex = -1, timerId = null, remaining = 0;
const result = document.querySelector("#result");
function suggest() {
  const options = activities[minutes][energy];
  let index = Math.floor(Math.random() * options.length);
  if (options.length > 1 && index === lastIndex) index = (index + 1) % options.length;
  lastIndex = index;
  const [emoji,title,description] = options[index];
  document.querySelector("#resultEmoji").textContent = emoji;
  document.querySelector("#resultTitle").textContent = title;
  document.querySelector("#resultText").textContent = description;
  document.querySelector("#resultTime").textContent = `${minutesLabels[minutes]} · ${energyLabels[energy]}`;
  result.hidden = false;
  document.querySelector("#timerDisplay").hidden = true;
  document.querySelector("#timerButton").innerHTML = 'ابدأ المؤقّت <span>▶</span>';
  clearInterval(timerId); timerId = null; remaining = 0;
  result.scrollIntoView({behavior:"smooth",block:"nearest"});
}
document.querySelectorAll(".choice").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".choice").forEach(item => item.classList.remove("selected"));
  button.classList.add("selected"); minutes = Number(button.dataset.minutes); lastIndex = -1;
}));
document.querySelectorAll(".energy").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".energy").forEach(item => item.classList.remove("active"));
  button.classList.add("active"); energy = button.dataset.energy; lastIndex = -1;
}));
document.querySelector("#suggest").addEventListener("click", suggest);
document.querySelector("#another").addEventListener("click", suggest);
document.querySelector("#timerButton").addEventListener("click", event => {
  if (timerId) { clearInterval(timerId); timerId = null; event.currentTarget.innerHTML = 'كمّل المؤقّت <span>▶</span>'; return; }
  if (!remaining) remaining = minutes * 60;
  const display = document.querySelector("#timerDisplay");
  display.hidden = false;
  const button = event.currentTarget;
  const render = () => {
    const min = String(Math.floor(remaining / 60)).padStart(2,"0");
    const sec = String(remaining % 60).padStart(2,"0");
    display.textContent = `${min}:${sec}`;
  };
  render(); button.innerHTML = 'إيقاف مؤقت <span>Ⅱ</span>';
  timerId = setInterval(() => {
    remaining--; render();
    if (remaining <= 0) {
      clearInterval(timerId); timerId = null; remaining = 0;
      button.textContent = "انتهت الفسحة — أحسنت";
      display.textContent = "✳";
    }
  },1000);
});
