// Twenty widely used international languages plus Vietnamese.
// The selection starts from CLDR 48 population estimates and keeps Korean for
// the Da Nang visitor context. Order keeps the four complete content locales first.
(() => {
  'use strict';
  // code | autonym | language | search | name | continue | guest | home | library | scan | profile | content language
  const rows = `
vi|Tiếng Việt|Ngôn ngữ|Tìm ngôn ngữ|Tên hoặc biệt danh|Tiếp tục|Tiếp tục với tên Khách|Trang chủ|Thư viện|Quét QR|Cá nhân|Ngôn ngữ nội dung
en|English|Language|Find a language|Name or nickname|Continue|Continue as guest|Home|Library|Scan QR|Profile|Content language
ko|한국어|언어|언어 검색|이름 또는 별명|계속|게스트로 계속|홈|도서관|QR 스캔|내 정보|콘텐츠 언어
zh|简体中文|语言|搜索语言|姓名或昵称|继续|以访客身份继续|首页|藏品库|扫码|个人|内容语言
hi|हिन्दी|भाषा|भाषा खोजें|नाम या उपनाम|जारी रखें|अतिथि के रूप में जारी रखें|होम|संग्रह|स्कैन|प्रोफ़ाइल|सामग्री की भाषा
es|Español|Idioma|Buscar un idioma|Nombre o apodo|Continuar|Continuar como invitado|Inicio|Colección|Escanear|Perfil|Idioma del contenido
ar|العربية|اللغة|ابحث عن لغة|الاسم أو اللقب|متابعة|المتابعة كضيف|الرئيسية|المجموعة|مسح الرمز|حسابي|لغة المحتوى
fr|Français|Langue|Rechercher une langue|Nom ou surnom|Continuer|Continuer comme invité|Accueil|Collection|Scanner|Profil|Langue du contenu
ur|اردو|زبان|زبان تلاش کریں|نام یا عرفیت|جاری رکھیں|بطور مہمان جاری رکھیں|ہوم|مجموعہ|اسکین|پروفائل|مواد کی زبان
bn|বাংলা|ভাষা|ভাষা খুঁজুন|নাম বা ডাকনাম|এগিয়ে যান|অতিথি হিসেবে এগিয়ে যান|হোম|সংগ্রহ|স্ক্যান|প্রোফাইল|বিষয়বস্তুর ভাষা
pt|Português|Idioma|Pesquisar idioma|Nome ou apelido|Continuar|Continuar como visitante|Início|Coleção|Ler QR|Perfil|Idioma do conteúdo
pa|ਪੰਜਾਬੀ|ਭਾਸ਼ਾ|ਭਾਸ਼ਾ ਲੱਭੋ|ਨਾਮ ਜਾਂ ਉਪਨਾਮ|ਅੱਗੇ ਵਧੋ|ਮਹਿਮਾਨ ਵਜੋਂ ਅੱਗੇ ਵਧੋ|ਘਰ|ਸੰਗ੍ਰਹਿ|ਸਕੈਨ|ਪ੍ਰੋਫਾਈਲ|ਸਮੱਗਰੀ ਦੀ ਭਾਸ਼ਾ
ru|Русский|Язык|Найти язык|Имя или псевдоним|Продолжить|Войти как гость|Главная|Коллекция|Сканер|Профиль|Язык материалов
sw|Kiswahili|Lugha|Tafuta lugha|Jina au lakabu|Endelea|Endelea kama mgeni|Nyumbani|Mkusanyo|Skani|Wasifu|Lugha ya maudhui
id|Bahasa Indonesia|Bahasa|Cari bahasa|Nama atau nama panggilan|Lanjutkan|Lanjutkan sebagai tamu|Beranda|Koleksi|Pindai|Profil|Bahasa konten
de|Deutsch|Sprache|Sprache suchen|Name oder Spitzname|Weiter|Als Gast fortfahren|Start|Sammlung|Scannen|Profil|Sprache der Inhalte
ja|日本語|言語|言語を検索|名前またはニックネーム|続ける|ゲストとして続ける|ホーム|資料庫|スキャン|マイページ|コンテンツの言語
te|తెలుగు|భాష|భాషను వెతకండి|పేరు లేదా ముద్దుపేరు|కొనసాగించండి|అతిథిగా కొనసాగించండి|హోమ్|సేకరణ|స్కాన్|ప్రొఫైల్|విషయ భాష
mr|मराठी|भाषा|भाषा शोधा|नाव किंवा टोपणनाव|पुढे जा|पाहुणे म्हणून पुढे जा|मुख्यपृष्ठ|संग्रह|स्कॅन|प्रोफाइल|मजकुराची भाषा
jv|Basa Jawa|Basa|Goleki basa|Jeneng utawa sesebutan|Terusaké|Mlebu dadi tamu|Ngarep|Koleksi|Pindai|Profil|Basa isi
tr|Türkçe|Dil|Dil ara|Ad veya takma ad|Devam et|Misafir olarak devam et|Ana sayfa|Koleksiyon|Tara|Profil|İçerik dili
`.trim().split('\n');
  const languages = new Map(rows.map(row => {
    const [code, name, language, search, nickname, next, guest, navhome, navcatalog, navscan, navprofile, content] = row.split('|');
    return [code, {code, name, language, search, nickname, next, guest, navhome, navcatalog, navscan, navprofile, content}];
  }));
  const original = new Set(['vi', 'en', 'ko', 'zh']);
  const rtl = new Set(['ar', 'ur']);
  const contentLanguage = code => original.has(code) ? code : 'en';
  const aliases = {in: 'id', cmn: 'zh', jw: 'jv'};
  function resolve(tag) {
    const value = String(tag || '').toLowerCase().replaceAll('_', '-');
    const code = aliases[value] || aliases[value.split('-')[0]] || value.split('-')[0];
    return languages.has(code) ? code : null;
  }

  function names(locale) {
    try { return new Intl.DisplayNames([locale], {type: 'language'}); } catch { return null; }
  }
  const fold = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd').trim();
  const english = names('en'), vietnamese = names('vi');
  const list = document.querySelector('.lang-options');
  const search = document.getElementById('language-search');
  const count = document.getElementById('language-count');
  const buttons = new Map();
  for (const [code, text] of languages) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.lang = code;
    button.lang = code;
    button.dir = 'auto';
    const native = document.createElement('span');
    native.textContent = text.name;
    const caption = document.createElement('small');
    button.append(native, caption);
    list.append(button);
    buttons.set(code, {button, caption, localTerm: '', terms: [code, text.name, english?.of(code), vietnamese?.of(code)].filter(Boolean).map(fold)});
  }
  function filter() {
    const query = fold(search.value);
    let visible = 0;
    for (const {button, localTerm, terms} of buttons.values()) {
      button.hidden = !localTerm.includes(query) && !terms.some(term => term.includes(query));
      if (!button.hidden) visible++;
    }
    count.textContent = visible + ' / ' + languages.size;
  }
  search.addEventListener('input', filter);
  let displayLocale;
  function localize(locale) {
    if (displayLocale === locale) return;
    displayLocale = locale;
    const display = names(locale);
    for (const [code, entry] of buttons) {
      const label = display?.of(code) || english?.of(code) || '';
      entry.localTerm = fold(label);
      entry.caption.textContent = label;
      entry.caption.lang = display?.resolvedOptions().locale || 'en';
      entry.caption.dir = 'auto';
      entry.caption.hidden = label === code || entry.localTerm === fold(languages.get(code).name);
    }
    filter();
  }
  function reset(code) {
    search.value = '';
    filter();
    buttons.get(code)?.button.scrollIntoView({block:'nearest'});
  }
  filter();
  window.MuseumLanguages = {languages, resolve, contentLanguage, original, rtl, reset, localize};
})();
