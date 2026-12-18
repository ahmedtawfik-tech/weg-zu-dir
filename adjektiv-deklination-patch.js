/* adjektiv-deklination-patch.js
   تصحيحات جداول تصريف الصفة في تطبيق Weg zu dir.
   بيتحمّل بعد netzwerk-grammar.js و lessons12.js وبيرقّع بالـid — مابيلمسش أي ملف تاني.
   idempotent: تحميله مرتين مابيضاعفش حاجة (بيتحقق من القيمة الحالية قبل الكتابة).
   المصدر: de.wiktionary.org صفحات Flexion:<صفة> (اتسحبت 18 ديسمبر 2026) — التفاصيل في التقرير والـCSV. */
(function () {
  'use strict';
  if (window.__ADJ_PATCH__) return;
  window.__ADJ_PATCH__ = 1;

  /* عقد التعديل: id + مسار جوه كائن الدرس + القيمة القديمة + الجديدة */
  var EDITS = [
    /* ---------- الدرس 28: الصفة بعد ein/eine (الخلط) ---------- */
    { id: 28, path: ['tables', 0, 'head', 4], from: 'جمع', to: 'جمع (keine/meine)' },
    { id: 28, path: ['tables', 0, 'note'],
      from: 'الفكرة: الصفة بتشيل العلامة اللي الـArtikel مش شايلها',
      to: 'الفكرة: الصفة بتشيل العلامة اللي الـArtikel مش شايلها. في الجمع مفيش «ein»، فبنستخدم keine/meine، والصفة بتاخد -en: keine guten Leute' },
    { id: 28, path: ['tables', 0, 'rows', 0, 4], from: 'gute Leute', to: 'keine guten Leute' },
    { id: 28, path: ['tables', 0, 'rows', 1, 4], from: 'gute Leute', to: 'keine guten Leute' },
    { id: 28, path: ['tables', 0, 'rows', 2, 4], from: 'guten Leuten', to: 'keinen guten Leuten' },
    { id: 28, path: ['mistakes', 3, 'wrong'],
      from: 'Das Wetter ist besser geworden? (خطأ في الاستخدام)',
      to: 'Das Wetter ist besser werden.' },
    { id: 28, path: ['mistakes', 3, 'why'],
      from: '«بيتحسن» = wird + صفة. ist besser = «أحسن» حالة ثابتة.',
      to: '«بيتحسن» = wird + صفة. ist besser = «أحسن» حالة ثابتة. أما «Das Wetter ist besser geworden» فدي Perfekt من werden وهي جملة صحيحة مش غلط.' },

    /* ---------- الدرس 35: الصفة بعد der/die/das (الضعيف) ---------- */
    { id: 35, path: ['mistakes', 0, 'wrong'],
      from: 'der gute Mann (Nom) / لكن: der guten Mann', to: 'der guten Mann' },
    { id: 35, path: ['mistakes', 2, 'wrong'],
      from: 'Ich fahre mit dem Bus? (الصح) / Ich fahre mit der Bus', to: 'Ich fahre mit der Bus.' },
    { id: 35, path: ['mistakes', 3, 'wrong'],
      from: 'Ich komme ohne meinen Termin? / ohne einen Termin صح، لكن: ohne Termin',
      to: 'Ich komme ohne ein Termin.' },
    { id: 35, path: ['mistakes', 3, 'right'], from: 'Ich komme ohne Termin', to: 'Ich komme ohne einen Termin.' },
    { id: 35, path: ['mistakes', 3, 'why'],
      from: 'ohne + Akkusativ، ولو الاسم عام من غير Artikel بيفضل Akkusativ من غير Artikel.',
      to: 'ohne + Akkusativ: ein بيتحول einen. و«ohne Termin» من غير أداة برضه صح، بس مع ein لازم einen.' },
    { id: 35, path: ['mistakes', 4, 'wrong'],
      from: 'Kannst du mir helfen? (مباشر شوية) / Könnten Sie mir helfen?', to: 'Könnte Sie mir helfen?' },
    { id: 35, path: ['mistakes', 4, 'right'], from: 'Könnten Sie mir helfen?', to: 'Könnten Sie mir helfen.' },
    { id: 35, path: ['mistakes', 5, 'wrong'],
      from: 'Ich gehe mit meiner Schwester? / mit meine Schwester', to: 'Ich gehe mit meine Schwester.' },

    /* ---------- الدرس 41: الصفة كاسم ---------- */
    { id: 41, path: ['mistakes', 4, 'wrong'],
      from: 'Die Stadt, wo ich geboren bin.', to: 'Die Stadt, was ich geboren bin.' },
    { id: 41, path: ['mistakes', 4, 'why'],
      from: 'wo مقبولة في الكلام، لكن الكتابة الرسمية تفضّل in der.',
      to: 'المكان بياخد wo مش was. وفي الكتابة الرسمية الأفضل «in der».' },

    /* ---------- الدرس 43: المقارنة قبل الاسم ---------- */
    { id: 43, path: ['mistakes', 2, 'wrong'],
      from: 'Ich gehe früh, um nicht spät zu kommen? / um zu nicht spät kommen',
      to: 'Ich gehe früh, um zu nicht spät zu kommen.' },

    /* ---------- الدرس 48: الصفة بدون أداة (القوي) ---------- */
    { id: 48, path: ['tables', 0, 'rows', 2, 3], from: 'gutem Brot', to: 'frischem Brot' },
    { id: 48, path: ['tables', 0, 'rows', 3, 3], from: 'guten Brotes', to: 'frischen Brotes' },
    { id: 48, path: ['tables', 1, 'rows', 2, 2], from: 'das gute Brot', to: 'das frische Brot' },
    { id: 48, path: ['mistakes', 0, 'wrong'],
      from: 'Ich trinke guter Wein? (في الـAkkusativ: guten Wein)', to: 'Ich trinke guter Wein.' }
  ];

  /* الدرس 31 في lessons12.js: قاعدته كانت بتقول إن المفرد كله -e، ودي غلط في الـAkkusativ المذكر */
  var L3_EDITS = [
    { path: ['31', 'g', 'rule'],
      from: 'بعد der/die/das الصفة بتاخد -e في المفرد (der gute Wein، die schöne Stadt، das neue Hotel)، و-en في الجمع والـDativ: die guten Weine، mit dem neuen Auto.',
      to: 'بعد der/die/das الصفة بتاخد -e في الـNominativ للمفرد التلاتة (der gute Wein، die schöne Stadt، das neue Hotel)، وفي الـAkkusativ للمؤنث والمحايد (die schöne Stadt، das neue Hotel). وبتاخد -en في الـAkkusativ المذكر (den guten Wein)، وفي الـDativ والـGenitiv كلهم، وفي الجمع: die guten Weine، mit dem neuen Auto، des guten Weines.' },
    { path: ['31', 'g', 'warn'],
      from: 'الصفة بتاخد نهايتها من الأداة: المفرد → -e، والجمع والـDativ → -en. الصفة دايماً بين الأداة والاسم.',
      to: 'الصفة بتاخد نهايتها من الأداة اللي قبلها، مش من الاسم: -e مع der/die/das في الـNominativ المفرد، ومع die/das في الـAkkusativ. و-en مع den وdem وdes، ومع der في الـDativ والـGenitiv، ومع die في الجمع. يعني أي أداة فيها Dativ أو جمع، الصفة وراها -en. والصفة دايماً بين الأداة والاسم.' }
  ];

  function get(o, p) { for (var i = 0; i < p.length; i++) { if (o === null || o === undefined) return null; o = o[p[i]]; } return o; }
  function set(o, p, v) { var t = get(o, p.slice(0, -1)); if (t !== null && t !== undefined) t[p[p.length - 1]] = v; }

  var applied = 0, already = 0, missed = [];

  function roots() {
    var r = [];
    if (window.NETZ_G) r.push(window.NETZ_G);
    if (window.GDEEP && window.GDEEP !== window.NETZ_G) r.push(window.GDEEP);
    return r;
  }

  EDITS.forEach(function (e) {
    roots().forEach(function (R) {
      var node = R[e.id];
      if (!node) return;
      var cur = get(node, e.path);
      if (cur === e.to) { already++; return; }
      if (cur === e.from) { set(node, e.path, e.to); applied++; }
      else missed.push('NETZ_G/GDEEP[' + e.id + '] ' + e.path.join('.') + ' :: ' + String(cur).slice(0, 60));
    });
  });

  L3_EDITS.forEach(function (e) {
    if (!window.L3) return;
    var cur = get(window.L3, e.path);
    if (cur === e.to) { already++; return; }
    if (cur === e.from) { set(window.L3, e.path, e.to); applied++; }
    else missed.push('L3.' + e.path.join('.') + ' :: ' + String(cur).slice(0, 60));
  });

  /* صف الأكوساتيف المذكر في درس 31 — مضاف مش مستبدل */
  (function () {
    var g = window.L3 && window.L3['31'] && window.L3['31'].g;
    if (!g || !Array.isArray(g.rows)) return;
    var has = g.rows.some(function (r) { return r && r[1] === 'guten Wein'; });
    if (has) { already++; return; }
    g.rows.push(['den', 'guten Wein', 'النبيتة الحلوة (مفعول)']);
    applied++;
  })();

  window.ADJ_PATCH = { applied: applied, alreadyApplied: already, missed: missed };
})();
