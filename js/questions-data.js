const BUILTIN_QUESTIONS = {
  all: [
    { q: "DNK molekulasida Adenin (A) qarshisida qaysi nukleotid joylashadi?", opts: ["Timin (T)", "Guanin (G)", "Sitozin (C)"] },
    { q: "Suvning normal atmosfera bosimidagi qaynash harorati nechaga teng?", opts: ["100 °C", "80 °C", "120 °C"] },
    { q: "Dunyodagi eng uzun daryo qaysi?", opts: ["Nil", "Amudaryo", "Volga"] },
    { q: "3x - 7 = 14 tenglamada x nechaga teng?", opts: ["7", "5", "9"] },
    { q: "Amir Temur qaysi yilda tavallud topgan?", opts: ["1336-yil", "1441-yil", "1370-yil"] },
    { q: "«Xamsa» dostonining muallifi kim?", opts: ["Alisher Navoiy", "Zahiriddin Bobur", "Gʻafur Gʻulom"] },
    { q: "7 × 8 nechaga teng?", opts: ["56", "54", "64"] },
    { q: "Hujayraning «energetik stansiyasi» qaysi organoid?", opts: ["Mitoxondriya", "Ribosoma", "Lizosoma"] },
    { q: "Uchburchakning ichki burchaklari yigʻindisi nechaga teng?", opts: ["180°", "360°", "90°"] },
    { q: "Oʻzbekistonning eng baland choʻqqisi qaysi?", opts: ["Hazrati Sulton", "Chimyon", "Bobotogʻ"] }
  ],
  biology: [
    { q: "Oqsil biosintezi hujayraning qaysi organoidida amalga oshadi?", opts: ["Ribosoma", "Golji majmuasi", "Vakuola"] },
    { q: "i-RNK da Timin (T) oʻrnida qaysi nukleotid uchraydi?", opts: ["Uratsil (U)", "Guanin (G)", "Adenin (A)"] },
    { q: "Odam yuragi nechta kameradan iborat?", opts: ["4 ta", "2 ta", "3 ta"] },
    { q: "Fotosintez jarayonida qaysi gaz ajralib chiqadi?", opts: ["Kislorod (O2)", "Karbonat angidrid", "Azot"] },
    { q: "Start-kodon qaysi tripletga toʻgʻri keladi?", opts: ["AUG", "UAA", "UGA"] },
    { q: "Guanin va Sitozin orasida nechta vodorod bogʻi hosil boʻladi?", opts: ["3 ta", "2 ta", "1 ta"] }
  ],
  physics: [
    { q: "Kuchning Xalqaro birliklar tizimidagi (SI) oʻlchov birligi nima?", opts: ["Nyuton (N)", "Joul (J)", "Vatt (W)"] },
    { q: "Yorugʻlikning vakuumdagi tezligi taxminan qancha?", opts: ["300 000 km/s", "340 m/s", "150 000 km/s"] },
    { q: "Elektr tokining kuchini qaysi asbob oʻlchaydi?", opts: ["Ampermetr", "Voltmetr", "Barometr"] },
    { q: "Nyutonning 2-qonuni formulasi qaysi?", opts: ["F = m · a", "E = m · c²", "P = F / S"] }
  ],
  geography: [
    { q: "Yer sharidagi eng katta okean qaysi?", opts: ["Tinch okeani", "Atlantika okeani", "Hind okeani"] },
    { q: "Oʻzbekiston nechta davlat bilan chegaradosh?", opts: ["5 ta", "4 ta", "6 ta"] },
    { q: "Dunyodagi eng baland choʻqqi (Everest) qaysi togʻ tizmasida?", opts: ["Himolay", "Pomir", "And"] },
    { q: "Avstraliya materigining poytaxti qaysi shahar?", opts: ["Kanberra", "Sidney", "Melburn"] }
  ],
  math: [
    { q: "Kvadratning tomoni 6 sm boʻlsa, uning yuzi nechaga teng?", opts: ["36 sm²", "24 sm²", "12 sm²"] },
    { q: "π (Pi) sonining taqribiy qiymati nechaga teng?", opts: ["3,14", "2,71", "1,41"] },
    { q: "2⁵ (2 ning 5-darajasi) nechaga teng?", opts: ["32", "16", "64"] },
    { q: "Toʻgʻri burchakli uchburchakda gipotenuza kvadrati nimaga teng?", opts: ["Katetlar kvadratlari yigʻindisiga", "Katetlar yigʻindisiga", "Perimetrga"] }
  ],
  history: [
    { q: "Samarqand shahri nechanchi yilda 2750 yilligini nishonladi?", opts: ["2007-yil", "2000-yil", "2016-yil"] },
    { q: "Mirzo Ulugʻbek rasadxonasi qaysi shaharda qurilgan?", opts: ["Samarqand", "Buxoro", "Xiva"] },
    { q: "Buyuk Ipak yoʻli qaysi hududlarni bogʻlagan?", opts: ["Xitoy va Oʻrta yer dengizi", "Avstraliya va Amerika", "Faqat Yevropa"] }
  ],
  lang_lit: [
    { q: "«Shum bola» qissasining muallifi kim?", opts: ["Gʻafur Gʻulom", "Abdulla Qodiriy", "Oybek"] },
    { q: "Oʻzbek tilida nechta unli tovush bor?", opts: ["6 ta", "5 ta", "8 ta"] },
    { q: "«Boburnoma» asari qaysi janrda yozilgan?", opts: ["Memuar (esdalik)", "Doston", "Drama"] }
  ],
  primary: [
    { q: "9 × 6 nechaga teng?", opts: ["54", "56", "48"] },
    { q: "1 soatda necha daqiqa bor?", opts: ["60 daqiqa", "100 daqiqa", "30 daqiqa"] },
    { q: "«Zumrad va Qimmat» ertagida Zumradga kim yordam beradi?", opts: ["Sehrgar kampir", "Boʻri", "Tulki"] },
    { q: "1 metrda necha santimetr bor?", opts: ["100 sm", "10 sm", "1000 sm"] }
  ]
};

const STORAGE_KEY = "lessonmetodica_questions_v1";

function getCustomQuestions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCustomQuestion(item) {
  const list = getCustomQuestions();
  list.unshift({ id: Date.now(), ...item });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function deleteCustomQuestion(id) {
  const list = getCustomQuestions().filter(q => q.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
