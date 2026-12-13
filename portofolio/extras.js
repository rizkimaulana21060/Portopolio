/* ===== extras.js : animasi scroll. Dimuat SETELAH script.js ===== */

// 1. Muncul saat di-scroll
const targets = document.querySelectorAll(
  ".sec-title, .about-grid .col, .stat, .tabs, .grid > *, .stack > *, .contact .card"
);
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    // masuk layar -> muncul, keluar layar -> sembunyi lagi (animasi ulang terus)
    en.target.classList.toggle("in", en.isIntersecting);
  });
}, { threshold: 0.15 });

targets.forEach((el, i) => {
  el.classList.add("rv");
  el.style.setProperty("--d", (i % 4) * 0.08 + "s"); // jeda berurutan
  io.observe(el);
});

// 2. Garis progress scroll
const bar = document.createElement("div");
bar.id = "bar";
document.body.append(bar);
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

// ===== 7. Dashboard skill: grafik bergerak, angka naik, mode terang/gelap =====
(() => {
  const dash = document.getElementById("dash");
  if (!dash) return;
  const skills = [["HTML",85],["CSS",80],["JS",75],["Java",60],["Python",70],["Git",55],["UI",65]];
  const chart = document.getElementById("dChart");
  chart.innerHTML = skills.map(([n]) => `<div class="bar"><i></i><span>${n}</span></div>`).join("");
  const bars = [...chart.querySelectorAll("i")];
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;

  // tinggi batang = nilai skill (+ goyang acak kalau wobble=true)
  const setBars = (wobble) => bars.forEach((b, i) => {
    const v = skills[i][1] + (wobble ? Math.random() * 18 - 9 : 0);
    b.style.height = Math.max(8, Math.min(100, v)) + "%";
  });

  // angka naik dari 0
  const count = (el, to, ms = 1400) => {
    const t0 = performance.now();
    (function f(now) {
      const k = Math.min((now - t0) / ms, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  };
  const mini = { p: DATA.projects.length, t: DATA.tech.length, c: DATA.certificates.length };

  let timer;
  const start = () => {
    setBars(false);
    count(document.getElementById("dScore"), 92);
    dash.querySelectorAll("[data-n]").forEach(el => count(el, mini[el.dataset.n], 900));
    if (!still) timer = setInterval(() => setBars(true), 1800); // batang naik-turun terus
  };
  const stop = () => {
    clearInterval(timer);
    bars.forEach(b => b.style.height = "0%");
    document.getElementById("dScore").textContent = "0";
  };
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.2 }).observe(dash);

  // tombol ganti mode terang/gelap
  const btn = document.getElementById("dashMode");
  btn.onclick = () => { btn.textContent = dash.classList.toggle("light") ? "☀" : "☾"; };
})();

// ===== 8. Tombol kembali ke atas (muncul setelah scroll 600px) =====
(() => {
  const b = document.createElement("button");
  b.id = "toTop"; b.type = "button"; b.textContent = "↑"; b.setAttribute("aria-label", "Kembali ke atas");
  b.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  document.body.append(b);
  addEventListener("scroll", () => b.classList.toggle("show", scrollY > 600), { passive: true });
})();

// ===== 9. Sapaan otomatis sesuai jam WIB =====
(() => {
  const el = document.getElementById("dGreet");
  if (!el) return;
  const greet = () => {
    // ambil jam di zona waktu Jakarta (WIB), apa pun zona waktu perangkat pengunjung
    const jam = +new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jakarta", hour: "numeric", hour12: false }).format(new Date()) % 24;
    el.textContent =
      jam >= 4 && jam < 12 ? "Good morning ☀️" :
      jam >= 12 && jam < 18 ? "Good afternoon 🌤️" :
      jam >= 18 && jam < 24 ? "Good evening 🌙" :
      "Hello, night owl 🦉";           // jam 00:00 - 03:59
  };
  greet();
  setInterval(greet, 60000);           // cek lagi tiap 1 menit
})();

// ===== 11. Menu zoom seperti dock: makin dekat kursor, makin besar =====
(() => {
  const pill = document.getElementById("pill");
  if (!pill || matchMedia("(hover:none)").matches) return;       // tidak untuk layar sentuh
  const spans = [...pill.querySelectorAll("a")].map((a) => {
    const s = document.createElement("span");                    // bungkus teks supaya yang membesar hanya teksnya
    s.textContent = a.textContent; a.textContent = ""; a.append(s);
    return s;
  });
  const MAX = 0.45, SPREAD = 100;                                  // MAX = tambahan zoom, SPREAD = jangkauan pengaruh (px)

  pill.addEventListener("pointermove", (e) => {
    pill.classList.add("dock");
    spans.forEach((s) => {
      const r = s.parentElement.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const k = Math.exp(-(d * d) / (2 * SPREAD * SPREAD));      // kurva lonceng: 1 tepat di kursor, 0 jauh
      s.style.transform = `translateY(${-k * 7}px) scale(${1 + MAX * k})`;
      s.style.filter = `brightness(${1 + k * 0.5})`;
    });
  });
  pill.addEventListener("pointerleave", () => {
    pill.classList.remove("dock");
    spans.forEach((s) => { s.style.transform = ""; s.style.filter = ""; });
  });
})();