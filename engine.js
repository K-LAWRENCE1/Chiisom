/* Learnence — shared engine
   Everything you may want to change lives in CONFIG and EXAMS below. */
(function () {
  "use strict";

  /* ─────────────────────────  CONFIG  ───────────────────────── */
  var CONFIG = {
    brand: "Learnence",
    tagline: "Practise like it's the real thing.",
    // Your WhatsApp in international digits only, no + and no spaces.
    // Leave empty and the WhatsApp buttons stay hidden until you set it.
    whatsapp: "",
    // Paystack PUBLIC key (starts pk_test_ or pk_live_). Leave the placeholder
    // and the pay buttons will explain that payments are not switched on yet.
    paystackKey: "pk_test_REPLACE_WITH_YOUR_PAYSTACK_PUBLIC_KEY",
    prices: { month: 1500, term: 3000 },
    freePerDay: 5
  };

  /* ─────────────────────────  EXAMS  ───────────────────────── */
  var EXAMS = {
    jamb: {
      name: "JAMB",
      full: "Unified Tertiary Matriculation Examination",
      tag: "UTME",
      blurb: "Practise the four subjects you registered, one question at a time, with the working shown after every answer.",
      subjects: ["english", "maths", "physics", "chemistry", "biology", "government", "economics"],
      minutesPerQ: 1,
      note: "In the real UTME you sit four subjects and answer about 180 questions in roughly two hours. Use these drills to build speed, then move to the timed paper."
    },
    waec: {
      name: "WAEC",
      full: "West African Senior School Certificate Examination",
      tag: "SSCE",
      blurb: "Objective practice across the core SSCE subjects, with the reason behind each answer so the correction sticks.",
      subjects: ["english", "maths", "biology", "chemistry", "physics", "government", "economics"],
      minutesPerQ: 1,
      note: "WAEC objectives reward accuracy more than raw speed, so read the options to the end before you choose."
    },
    neco: {
      name: "NECO",
      full: "National Examinations Council",
      tag: "SSCE",
      blurb: "Same syllabus, same style of questioning as WAEC — useful as a second pass to confirm what you actually know.",
      subjects: ["english", "maths", "biology", "chemistry", "physics", "government", "economics"],
      minutesPerQ: 1,
      note: "If you can score well here after practising WAEC, you know the topic and not just the question."
    }
  };

  var DAY = 86400000;

  /* ─────────────────────────  storage  ───────────────────────── */
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function getAccess() {
    var a = readJSON("pm_access", null);
    if (!a || !a.exp) return null;
    return a.exp > Date.now() ? a : null;
  }
  function isPaid() { return !!getAccess(); }

  function freeUsed(subjectId) {
    var f = readJSON("pm_free", null);
    if (!f || f.date !== todayKey()) return 0;
    return (f.used && f.used[subjectId]) || 0;
  }
  function bumpFree(subjectId) {
    var f = readJSON("pm_free", null);
    if (!f || f.date !== todayKey()) f = { date: todayKey(), used: {} };
    f.used[subjectId] = (f.used[subjectId] || 0) + 1;
    writeJSON("pm_free", f);
  }
  function freeLeft(subjectId) {
    return Math.max(0, CONFIG.freePerDay - freeUsed(subjectId));
  }

  /* ─────────────────────────  helpers  ───────────────────────── */
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function params() {
    var out = {};
    new URLSearchParams(location.search).forEach(function (v, k) { out[k] = v; });
    return out;
  }
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function bank() { return window.PM_BANK || {}; }

  /* ─────────────────────────  payments  ───────────────────────── */
  function keyReady() {
    return CONFIG.paystackKey && CONFIG.paystackKey.indexOf("REPLACE_WITH") === -1;
  }

  function loadPaystack(cb) {
    if (window.PaystackPop) return cb();
    var s = document.createElement("script");
    s.src = "https://js.paystack.co/v1/inline.js";
    s.onload = cb;
    s.onerror = function () { alert("Could not reach the payment service. Check your connection and try again."); };
    document.head.appendChild(s);
  }

  function pay(plan) {
    var amount = CONFIG.prices[plan];
    var label = plan === "term" ? "Learnence — 3 months" : "Learnence — 1 month";

    if (!keyReady()) {
      modal(
        "Payments not switched on yet",
        "This site still has a placeholder Paystack key, so no money can be taken. Add your public key in engine.js and the pay buttons will start working."
      );
      return;
    }

    loadPaystack(function () {
      var handler = window.PaystackPop.setup({
        key: CONFIG.paystackKey,
        email: prompt("Email for your receipt:", "") || "",
        amount: amount * 100,
        currency: "NGN",
        metadata: { custom_fields: [{ display_name: "Plan", variable_name: "plan", value: plan }] },
        callback: function (response) {
          var access = {
            plan: plan,
            ref: response.reference,
            at: Date.now(),
            exp: Date.now() + (plan === "term" ? 90 : 30) * DAY
          };
          writeJSON("pm_access", access);
          modal(
            "Payment received",
            "Reference " + response.reference + ". Access is now open on this device. Keep that reference — we check it against the dashboard to verify your subscription."
          );
        },
        onClose: function () { /* user closed the window; nothing to do */ }
      });
      handler.openIframe();
    });
  }

  function modal(title, body) {
    var m = document.getElementById("pmModal");
    if (!m) {
      m = el("div", "modal");
      m.id = "pmModal";
      var box = el("div", "box");
      var h = el("h3"); h.id = "pmModalTitle";
      var p = el("p"); p.id = "pmModalBody";
      var b = el("button", "btn", "Close");
      b.type = "button";
      b.onclick = function () { m.classList.remove("show"); };
      box.appendChild(h); box.appendChild(p); box.appendChild(b);
      m.appendChild(box);
      m.addEventListener("click", function (e) { if (e.target === m) m.classList.remove("show"); });
      document.body.appendChild(m);
    }
    m.querySelector("#pmModalTitle").textContent = title;
    m.querySelector("#pmModalBody").textContent = body;
    m.classList.add("show");
  }

  /* ─────────────────────────  nav  ───────────────────────── */
  function mountNav() {
    var host = document.querySelector("[data-pm-nav]");
    if (!host) return;
    var page = host.getAttribute("data-page") || "";
    var links = [
      { href: "jamb.html", text: "JAMB", key: "jamb" },
      { href: "waec.html", text: "WAEC", key: "waec" },
      { href: "neco.html", text: "NECO", key: "neco" },
      { href: "past-questions.html", text: "Practice papers", key: "papers", cls: "hide-sm" },
      { href: "pricing.html", text: isPaid() ? "My access" : "Pricing", key: "pricing" }
    ];
    links.forEach(function (l) {
      var a = el("a", (page === l.key ? "on " : "") + (l.cls || ""), l.text);
      a.href = l.href;
      host.appendChild(a);
    });
    var freeLeftBox = document.querySelector("[data-pm-access]");
    if (freeLeftBox) {
      var acc = getAccess();
      freeLeftBox.textContent = acc
        ? "Subscribed · " + Math.ceil((acc.exp - Date.now()) / DAY) + " days left"
        : "Free plan";
    }
  }

  /* ─────────────────────────  exam page  ───────────────────────── */
  function mountExam() {
    var host = document.getElementById("subjectGrid");
    if (!host) return;
    var examId = host.getAttribute("data-exam");
    var exam = EXAMS[examId];
    var b = bank();
    if (!exam) return;

    var note = document.getElementById("examNote");
    if (note) note.textContent = exam.note;

    exam.subjects.forEach(function (id) {
      var subject = b[id];
      if (!subject) return;
      var a = el("a", "subject");
      a.href = "practice.html?exam=" + examId + "&subject=" + id;
      var left = el("span");
      left.textContent = subject.name;
      var count = el("span", "count", subject.questions.length + " q");
      a.appendChild(left);
      a.appendChild(count);
      host.appendChild(a);
    });

    var paperLink = document.getElementById("paperLink");
    if (paperLink) paperLink.href = "past-questions.html?exam=" + examId;
  }

  /* ─────────────────────────  practice  ───────────────────────── */
  function mountPractice() {
    var host = document.getElementById("quizHost");
    if (!host) return;

    var p = params();
    var examId = p.exam || "jamb";
    var subjectId = p.subject || "maths";
    var exam = EXAMS[examId] || EXAMS.jamb;
    var subject = bank()[subjectId];
    if (!subject) {
      host.innerHTML = '<p class="notice">That subject is not loaded yet.</p>';
      return;
    }

    var titleEl = document.getElementById("quizTitle");
    if (titleEl) titleEl.textContent = exam.name + " · " + subject.name;
    var crumb = document.getElementById("quizCrumb");
    if (crumb) { crumb.textContent = exam.name; crumb.href = examId + ".html"; }

    var isPaper = p.mode === "paper";
    var paid = isPaid();

    if (isPaper) {
      if (!paid) {
        host.innerHTML =
          '<div class="quiz"><h2 class="sec">Timed papers are part of the subscription</h2>' +
          '<p class="sec-sub">Free practice is ' + CONFIG.freePerDay + ' questions a day, one subject at a time. ' +
          'A timed paper across subjects needs a plan.</p>' +
          '<div class="btn-row"><a class="btn" href="pricing.html">See plans</a>' +
          '<a class="btn ghost" href="practice.html?exam=' + examId + '&subject=' + subjectId + '">Practise free instead</a></div></div>';
        return;
      }
      var merged = [];
      exam.subjects.forEach(function (sid) {
        var s = bank()[sid];
        if (s) merged = merged.concat(s.questions);
      });
      subject = { name: "Timed paper", questions: merged };
      subjectId = "paper";
      if (titleEl) titleEl.textContent = exam.name + " · Timed paper";
    }

    var all = subject.questions;
    var limit = paid ? all.length : Math.min(freeLeft(subjectId), all.length);

    if (limit === 0) {
      host.innerHTML =
        '<div class="quiz"><h2 class="sec">That is today\'s free practice</h2>' +
        '<p class="sec-sub">You have used your ' + CONFIG.freePerDay + " free questions in " + subject.name +
        " today. Subscribe to keep going without a limit.</p>" +
        '<div class="btn-row"><a class="btn" href="pricing.html">See plans</a>' +
        '<a class="btn ghost" href="' + examId + '.html">Try another subject</a></div></div>';
      return;
    }

    var list = shuffle(all).slice(0, limit);
    var state = { idx: 0, chosen: [], score: 0, done: false, remaining: 0 };
    var tick = null;

    function fmt(s) {
      var m = Math.floor(s / 60), x = s % 60;
      return (m < 10 ? "0" : "") + m + ":" + (x < 10 ? "0" : "") + x;
    }

    if (isPaper) {
      state.remaining = Math.round(list.length * 60 * exam.minutesPerQ);
      tick = setInterval(function () {
        state.remaining--;
        var node = document.getElementById("pmTimer");
        if (node) node.textContent = fmt(Math.max(0, state.remaining));
        if (state.remaining <= 0) { clearInterval(tick); finish(); }
      }, 1000);
    }

    function render() {
      host.innerHTML = "";
      var card = el("div", "quiz");

      var top = el("div", "quiz-top");
      var left = el("span", null, "Question " + (state.idx + 1) + " of " + list.length);
      top.appendChild(left);
      var pill;
      if (isPaper) {
        pill = el("span", "pill timer", fmt(Math.max(0, state.remaining)));
        pill.id = "pmTimer";
      } else {
        pill = el("span", "pill" + (paid ? "" : " timer"),
          paid ? subject.name : "Free · " + Math.max(0, limit - state.idx) + " left today");
      }
      top.appendChild(pill);
      card.appendChild(top);

      var bar = el("div", "bar");
      var fill = el("i");
      fill.style.width = Math.round(((state.idx) / list.length) * 100) + "%";
      bar.appendChild(fill);
      card.appendChild(bar);

      var item = list[state.idx];
      card.appendChild(el("p", "q-text", item.q));

      var opts = el("ul", "opts");
      var picked = state.chosen[state.idx];

      item.o.forEach(function (text, i) {
        var li = el("li");
        var btn = el("button", "opt");
        btn.type = "button";
        var k = el("span", "k", "ABCD".charAt(i));
        btn.appendChild(k);
        btn.appendChild(el("span", null, text));
        if (picked != null) {
          btn.disabled = true;
          if (i === item.a) btn.classList.add("right");
          else if (i === picked) btn.classList.add("wrong");
        } else {
          btn.onclick = function () { choose(i); };
        }
        li.appendChild(btn);
        opts.appendChild(li);
      });
      card.appendChild(opts);

      if (picked != null) {
        if (paid) card.appendChild(el("p", "explain", item.e));
        else card.appendChild(el("p", "locked", "The explanation is part of the subscription. Subscribe to see the working for every question."));
        var next = el("button", "btn", state.idx === list.length - 1 ? "See my score" : "Next question");
        next.type = "button";
        next.onclick = function () {
          if (state.idx === list.length - 1) finish();
          else { state.idx++; render(); }
        };
        card.appendChild(next);
      }

      host.appendChild(card);
    }

    function choose(i) {
      if (state.chosen[state.idx] != null) return;
      state.chosen[state.idx] = i;
      if (i === list[state.idx].a) state.score++;
      if (!paid) bumpFree(subjectId);
      render();
    }

    function finish() {
      if (tick) { clearInterval(tick); tick = null; }
      host.innerHTML = "";
      var card = el("div", "quiz");
      var pct = Math.round((state.score / list.length) * 100);
      var res = el("div", "result");
      res.appendChild(el("div", "score", state.score + "/" + list.length));
      res.appendChild(el("p", null, pct + "% correct in " + subject.name));
      card.appendChild(res);

      var best = readJSON("pm_best", {});
      var key = examId + ":" + subjectId;
      if (!best[key] || pct > best[key]) { best[key] = pct; writeJSON("pm_best", best); }
      card.appendChild(el("p", "fine", "Best score on this device: " + best[key] + "%"));

      var row = el("div", "btn-row");
      var again = el("button", "btn", "Practise again");
      again.type = "button";
      again.onclick = function () { location.reload(); };
      row.appendChild(again);
      var other = el("a", "btn ghost", "Other subjects");
      other.href = examId + ".html";
      row.appendChild(other);
      card.appendChild(row);

      if (!paid) {
        var up = el("div");
        up.style.marginTop = "16px";
        var link = el("a", "btn big", "Unlock every subject");
        link.href = "pricing.html";
        up.appendChild(link);
        card.appendChild(up);
      }
      host.appendChild(card);
    }

    render();
  }

  /* ─────────────────────────  pricing  ───────────────────────── */
  function mountPricing() {
    document.querySelectorAll("[data-pay]").forEach(function (btn) {
      btn.addEventListener("click", function () { pay(btn.getAttribute("data-pay")); });
    });

    var status = document.getElementById("accessStatus");
    if (status) {
      var acc = getAccess();
      status.textContent = acc
        ? "You have " + acc.plan + " access until " + new Date(acc.exp).toDateString() + " · ref " + acc.ref
        : "You are on the free plan: " + CONFIG.freePerDay + " questions per subject per day, no explanations.";
    }

    var wa = document.querySelector("[data-wa]");
    if (wa && CONFIG.whatsapp) {
      wa.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
        encodeURIComponent("Hi, I paid for Learnence. My reference is: ");
      wa.style.display = "";
    }
  }

  /* ─────────────────────────  papers  ───────────────────────── */
  function mountPapers() {
    var host = document.getElementById("paperList");
    if (!host) return;
    var p = params();
    var b = bank();

    Object.keys(EXAMS).forEach(function (examId) {
      if (p.exam && p.exam !== examId) return;
      var exam = EXAMS[examId];
      var total = 0;
      exam.subjects.forEach(function (sid) { if (b[sid]) total += b[sid].questions.length; });

      var card = el("div", "card");
      card.appendChild(el("h3", null, exam.name + " timed paper"));
      card.appendChild(el("p", null,
        total + " questions across " + exam.subjects.filter(function (s) { return b[s]; }).length +
        " subjects · " + total * exam.minutesPerQ + " minutes. Answers and markings at the end."));
      var a = el("a", "btn", "Start paper");
      a.href = "practice.html?exam=" + examId + "&subject=" + exam.subjects[0] + "&mode=paper";
      card.appendChild(a);
      host.appendChild(card);
    });
  }

  /* ─────────────────────────  boot  ───────────────────────── */
  function boot() {
    mountNav();
    mountExam();
    mountPractice();
    mountPricing();
    mountPapers();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.PM = { CONFIG: CONFIG, EXAMS: EXAMS, isPaid: isPaid, getAccess: getAccess, pay: pay };
})();
