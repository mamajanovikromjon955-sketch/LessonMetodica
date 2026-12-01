const SVG_SCENES = {
  forehead: [
    `<svg viewBox="0 0 100 70"><circle cx="50" cy="38" r="18" fill="#fde68a"/><rect x="34" y="16" width="32" height="12" rx="3" fill="#0f766e"/><text x="50" y="25" font-size="8" fill="#fff" text-anchor="middle">DNK / SHER</text></svg>`,
    `<svg viewBox="0 0 100 70"><circle cx="28" cy="38" r="14" fill="#fde68a"/><circle cx="72" cy="38" r="14" fill="#bfdbfe"/><text x="50" y="20" font-size="10" fill="#0f766e" font-weight="bold" text-anchor="middle">HA / YOʻQ?</text></svg>`,
    `<svg viewBox="0 0 100 70"><circle cx="50" cy="38" r="18" fill="#86efac"/><text x="50" y="42" font-size="16" text-anchor="middle">🎉</text></svg>`
  ],
  trashket: [
    `<svg viewBox="0 0 100 70"><rect x="15" y="15" width="70" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="50" y="39" font-size="11" font-weight="bold" fill="#0369a1" text-anchor="middle">2x + 5 = 15</text></svg>`,
    `<svg viewBox="0 0 100 70"><circle cx="25" cy="45" r="9" fill="#cbd5e1"/><path d="M35 42 Q 55 10 75 40" stroke="#f59e0b" stroke-width="3" fill="none" stroke-dasharray="4"/><polygon points="68,42 84,42 80,62 72,62" fill="#64748b"/></svg>`,
    `<svg viewBox="0 0 100 70"><text x="50" y="42" font-size="15" font-weight="bold" fill="#16a34a" text-anchor="middle">+3 BALL! 🏀</text></svg>`
  ],
  hotseat: [
    `<svg viewBox="0 0 100 70"><rect x="20" y="10" width="60" height="30" fill="#1e293b"/><text x="50" y="29" font-size="9" fill="#fde047" text-anchor="middle">AMIR TEMUR</text><circle cx="50" cy="54" r="11" fill="#fca5a5"/></svg>`,
    `<svg viewBox="0 0 100 70"><text x="50" y="26" font-size="9" fill="#dc2626" font-weight="bold" text-anchor="middle">🚫 SOʻZNI AYTMA!</text><text x="50" y="48" font-size="18" text-anchor="middle">🗣️👐</text></svg>`,
    `<svg viewBox="0 0 100 70"><text x="50" y="42" font-size="14" font-weight="bold" fill="#0f766e" text-anchor="middle">TOPILDI! ⏱️</text></svg>`
  ],
  corners: [
    `<svg viewBox="0 0 100 70"><rect x="6" y="6" width="22" height="16" fill="#ef4444"/><text x="17" y="17" font-size="10" fill="#fff" text-anchor="middle">A</text><rect x="72" y="6" width="22" height="16" fill="#3b82f6"/><text x="83" y="17" font-size="10" fill="#fff" text-anchor="middle">B</text><rect x="6" y="48" width="22" height="16" fill="#10b981"/><text x="17" y="59" font-size="10" fill="#fff" text-anchor="middle">C</text><rect x="72" y="48" width="22" height="16" fill="#f59e0b"/><text x="83" y="59" font-size="10" fill="#fff" text-anchor="middle">D</text></svg>`,
    `<svg viewBox="0 0 100 70"><text x="50" y="40" font-size="22" text-anchor="middle">🏃‍♂️💨🏃‍♀️</text></svg>`,
    `<svg viewBox="0 0 100 70"><rect x="25" y="18" width="50" height="34" rx="8" fill="#10b981"/><text x="50" y="39" font-size="13" fill="#fff" font-weight="bold" text-anchor="middle">C TOʻGʻRI!</text></svg>`
  ]
};

const TEACHING_METHODS = [
  {
    id: "m1",
    subject: "biology",
    stage: "warmup",
    duration: "5 min",
    funLevel: "😂😂😂",
    scenes: SVG_SCENES.forehead,
    uz: {
      title: "Peshonadagi Maxluq / Organ",
      tag: "Biologiya • Geografiya",
      steps: ["1. Kartochka peshonaga", "2. Sinfga Ha/Yoʻq savol", "3. 60 soniyada topish"],
      desc: "Doskaga chiqqan oʻquvchi peshonasiga yopishtirilgan hayvon, hujayra organoidi yoki davlat nomini koʻrmaydi. Sinfga kulgili «Ha/Yoʻq» savollari berib oʻzini kimligini topadi."
    },
    ru: {
      title: "Кто я на лбу?",
      tag: "Биология • География",
      steps: ["1. Карточка на лоб", "2. Вопросы Да/Нет классу", "3. Угадать за 60 сек"],
      desc: "Ученик у доски не видит слово на своей карточке (органоид, животное или страна) и задает классу смешные вопросы с ответом только «Да» или «Нет»."
    },
    en: {
      title: "Forehead Mystery",
      tag: "Biology • Geography",
      steps: ["1. Card on forehead", "2. Yes/No class clues", "3. Guess in 60s"],
      desc: "A student stands with a biology or geography term taped to their forehead and asks the class rapid Yes/No questions to guess what they are."
    }
  },
  {
    id: "m2",
    subject: "math",
    stage: "main",
    duration: "10 min",
    funLevel: "🔥🏀",
    scenes: SVG_SCENES.trashket,
    uz: {
      title: "Qogʻoz Basketbol (Trashketball)",
      tag: "Matematika • Algebra • Fizika",
      steps: ["1. Misolni tez yech", "2. Qogʻozni gʻijimla", "3. Savatga otib +ball ol"],
      desc: "Jamoa algebraik tenglama yoki fizik masalani toʻgʻri yechsa +1 ball oladi va gʻijimlangan qogʻozni sinf chelakchasiga (savatga) tushirib qoʻshimcha +2 yoki +3 ball yutadi!"
    },
    ru: {
      title: "Бумажный Баскетбол (Trashketball)",
      tag: "Математика • Алгебра • Физика",
      steps: ["1. Реши пример", "2. Скомкай лист", "3. Попади в корзину"],
      desc: "За правильное решение уравнения команда получает +1 балл и право бросить бумажный мяч в корзину с разных дистанций за бонусные +2 или +3 балла!"
    },
    en: {
      title: "Trashketball Review",
      tag: "Math • Algebra • Physics",
      steps: ["1. Solve the problem", "2. Crumple paper ball", "3. Shoot for bonus pts"],
      desc: "Teams solve an algebra or physics problem for 1 point, then shoot a paper ball into the trash bin from taped floor lines for +2 or +3 bonus points!"
    }
  },
  {
    id: "m3",
    subject: "history",
    stage: "main",
    duration: "8 min",
    funLevel: "🎭😂",
    scenes: SVG_SCENES.hotseat,
    uz: {
      title: "Issiq Stul (Soʻz Taqiqi)",
      tag: "Tarix • Ona tili • Adabiyot",
      steps: ["1. Doskaga teskari oʻtir", "2. Oʻzak soʻzni aytmaslik", "3. Imo-ishora va taʼrif"],
      desc: "Oʻquvchi doskaga orqa oʻgirib oʻtiradi. Doskada yozilgan tarixiy shaxs yoki asar qahramonini sinfdoshlari oʻzak soʻzni ishlatmasdan kulgili taʼriflar bilan tushuntiradi."
    },
    ru: {
      title: "Горячий Стул (Табу)",
      tag: "История • Литература",
      steps: ["1. Спиной к доске", "2. Запрет однокоренных", "3. Объясни жестами"],
      desc: "Ученик сидит спиной к доске, где написано имя исторического героя. Класс объясняет, кто это, не называя запрещенных слов."
    },
    en: {
      title: "Hot Seat Taboo",
      tag: "History • Literature",
      steps: ["1. Back to the board", "2. No root words allowed", "3. Funny clues & gestures"],
      desc: "One student sits facing away from the board while classmates describe the historical figure or literary character without saying forbidden words."
    }
  },
  {
    id: "m4",
    subject: "primary",
    stage: "active",
    duration: "7 min",
    funLevel: "🏃‍♂️⚡",
    scenes: SVG_SCENES.corners,
    uz: {
      title: "Toʻrt Burchak Poygasi",
      tag: "Boshlangʻich • Oʻqish • Matematika",
      steps: ["1. 4 burchakka A, B, C, D", "2. Savol oʻqiladi", "3. Toʻgʻri burchakka yugur!"],
      desc: "Sinfning 4 burchagiga A, B, C, D harflari osiladi. Oʻqituvchi karra jadvali yoki ertakdan savol oʻqiganda bolalar oʻzlari toʻgʻri deb bilgan burchakka yugurib boradi."
    },
    ru: {
      title: "Четыре Угла",
      tag: "Начальные классы • Чтение • Мат.",
      steps: ["1. Буквы A, B, C, D в углах", "2. Вопрос учителя", "3. Беги в правильный угол!"],
      desc: "В 4 углах класса вешаются буквы A, B, C, D. Учитель читает вопрос, а ученики весело перебегают в угол с правильным ответом."
    },
    en: {
      title: "Four Corners Dash",
      tag: "Primary • Reading • Math",
      steps: ["1. Label corners A, B, C, D", "2. Read question aloud", "3. Run to right corner!"],
      desc: "Label the 4 classroom corners A, B, C, and D. When the teacher reads a question, students dash to the corner matching their answer."
    }
  },
  {
    id: "m5",
    subject: "physics",
    stage: "warmup",
    duration: "5 min",
    funLevel: "🔬🤯",
    scenes: SVG_SCENES.forehead,
    uz: {
      title: "Jinni Ixtirochi & Fizik Detektiv",
      tag: "Fizika • Geografiya",
      steps: ["1. Kulgili muammo beriladi", "2. 60 soniya oʻylash", "3. Fizik qonun bilan yechim"],
      desc: "Oʻqituvchi gʻalati vaziyat aytadi (masalan: «Oyga borsak choy qaynatib icha olamizmi?»). Jamoalar 1 daqiqada bosim va qaynash harorati qonuni bilan kulgili, ammo aniq javob beradi."
    },
    ru: {
      title: "Физический Детектив",
      tag: "Физика • География",
      steps: ["1. Странная ситуация", "2. 60 секунд на идею", "3. Докажи законом физики"],
      desc: "Учитель задает парадокс (например: «Можно ли вскипятить чай на Луне?»). Команды за 60 секунд объясняют ответ законами физики."
    },
    en: {
      title: "Physics Detective",
      tag: "Physics • Geography",
      steps: ["1. Absurd scenario", "2. 60s team huddle", "3. Prove with physics law"],
      desc: "Teacher presents a quirky scenario (e.g., 'Can you boil tea on the Moon?'). Teams have 60 seconds to explain using real physics laws."
    }
  },
  {
    id: "m6",
    subject: "lang_lit",
    stage: "active",
    duration: "6 min",
    funLevel: "🤣📖",
    scenes: SVG_SCENES.hotseat,
    uz: {
      title: "Buzilgan Telefon Ertakchisi",
      tag: "Ona tili • Adabiyot • Oʻqish",
      steps: ["1. Qator boʻlib tizilish", "2. Quloqqa 3 ta kalit soʻz", "3. Oxirgi oʻquvchi hikoya tuzadi"],
      desc: "Har bir qatorning birinchi oʻquvchisiga 3 ta soʻz (masalan: «Alpomish, kompyuter, chumoli») pichirlab aytiladi. Oxirgi oʻquvchi yetib kelgan soʻzlardan 2 gaplik kulgili hikoya tuzadi."
    },
    ru: {
      title: "Сломанный Телефон Сказочника",
      tag: "Родной язык • Литература",
      steps: ["1. Ряд учеников", "2. Шепотом 3 слова", "3. Финальный рассказ"],
      desc: "Первому ученику в ряду шепчут 3 слова. Последний ученик составляет из дошедших слов смешной мини-рассказ из 2 предложений."
    },
    en: {
      title: "Broken Telephone Story",
      tag: "Language • Literature",
      steps: ["1. Line up teams", "2. Whisper 3 keywords", "3. Last student tells story"],
      desc: "Whisper 3 random words down the row. The last student must invent a funny 2-sentence story using whatever words survived!"
    }
  }
];
