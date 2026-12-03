// Venue Map URLs (swap these with exact Google Maps pin short-links anytime)
const VENUE_URLS = {
  residence:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("House no 44, Panchanantala, Mohanpur, Barrackpore"),
  wedding:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Maya Villa, Kundu Bari More, Kalyani Highway, Barrackpore, Kolkata 700122"),
  reception:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Bijjoypur Town Club, H.B Town, Sodepur, Kolkata 700110"),
};

// Event metadata for .ics Add-to-Calendar downloads (IST +05:30)
const CALENDAR_EVENTS = {
  aiburobhath: {
    title: "Debarima's Aiburobhath",
    start: "20270128T120000",
    end: "20270128T160000",
    location: "House no 44, Panchanantala, Mohanpur, Barrackpore",
    description: "The bride's last meal as a maiden, fed with love by the family. Hosted by the Paul Family.",
  },
  briddhi: {
    title: "Debarima's Briddhi Ceremony",
    start: "20270129T083000",
    end: "20270129T103000",
    location: "House no 44, Panchanantala, Mohanpur, Barrackpore",
    description: "Blessings of the ancestors come before every new beginning. Hosted by the Paul Family.",
  },
  haldi: {
    title: "Debarima's Gaye Holud (Haldi)",
    start: "20270129T110000",
    end: "20270129T140000",
    location: "House no 44, Panchanantala, Mohanpur, Barrackpore",
    description: "Turmeric, fish and sweets, sent as the bride's gifts. Hosted by the Paul Family.",
  },
  wedding: {
    title: "Debarima & Indrashish — Shubho Bibaho (Wedding)",
    start: "20270129T180000",
    end: "20270129T233000",
    location: "Maya Villa, Kundu Bari More, Kalyani Highway, Barrackpore, Kolkata - 700122",
    description: "Cordially inviting you and your family to grace the auspicious wedding celebrations of Debarima & Indrashish. - Paul Family",
  },
  reception: {
    title: "Debarima & Indrashish — Boubhat Reception",
    start: "20270131T190000",
    end: "20270131T230000",
    location: '"Club House", Bijjoypur Town Club, H.B Town, Sodepur, Kolkata - 700110',
    description: "The bride is welcomed into her new home. Boubhat Reception.",
  },
};

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Wire Google Maps buttons
document.getElementById("mapBtnResidence").href = VENUE_URLS.residence;
document.getElementById("mapBtnWedding").href = VENUE_URLS.wedding;
document.getElementById("mapBtnReception").href = VENUE_URLS.reception;

// Countdown to Friday, 29 January 2027, 6:00 PM IST (+05:30)
const WEDDING_TARGET = new Date("2027-01-29T18:00:00+05:30").getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = WEDDING_TARGET - now;
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minsEl = document.getElementById("cdMins");
  const secsEl = document.getElementById("cdSecs");

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minsEl.textContent = "00";
    secsEl.textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minsEl.textContent = String(mins).padStart(2, "0");
  secsEl.textContent = String(secs).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Video Play Button
const videoEl = document.getElementById("inviteVideo");
const playBtn = document.getElementById("playVideoBtn");
playBtn.addEventListener("click", () => {
  if (videoEl.paused) {
    videoEl.muted = false;
    videoEl.play().catch(() => {});
    playBtn.textContent = "Pause Video";
  } else {
    videoEl.pause();
    playBtn.textContent = "Play Video with Sound";
  }
});
videoEl.addEventListener("play", () => (playBtn.textContent = "Pause Video"));
videoEl.addEventListener("pause", () => (playBtn.textContent = "Play Video with Sound"));
videoEl.addEventListener("ended", () => (playBtn.textContent = "Replay Video"));

// Copy Address buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const addr = btn.getAttribute("data-address");
    try {
      await navigator.clipboard.writeText(addr);
      showToast("Venue address copied!");
    } catch {
      showToast("Address: " + addr);
    }
  });
});

// .ics Calendar download buttons
document.querySelectorAll(".cal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-event");
    const ev = CALENDAR_EVENTS[key];
    if (!ev) return;

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//DebarimaIndrashishWedding//EN",
      "BEGIN:VEVENT",
      `UID:${key}-20270129@debarima-indrashish.wedding`,
      `DTSTART;TZID=Asia/Kolkata:${ev.start}`,
      `DTEND;TZID=Asia/Kolkata:${ev.end}`,
      `SUMMARY:${ev.title}`,
      `LOCATION:${ev.location}`,
      `DESCRIPTION:${ev.description}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${key}_jan2027.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite downloaded!");
  });
});

// Subtle falling marigold & jasmine petals canvas
(function initPetals() {
  const canvas = document.getElementById("petalsCanvas");
  const ctx = canvas.getContext("2d");
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const colors = [
    "rgba(232, 138, 28, 0.38)",
    "rgba(244, 185, 52, 0.36)",
    "rgba(182, 56, 44, 0.24)",
  ];

  const petals = Array.from({ length: 22 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    rx: 4 + Math.random() * 4,
    ry: 2.5 + Math.random() * 2.5,
    vy: 0.4 + Math.random() * 0.7,
    vx: (Math.random() - 0.5) * 0.4,
    angle: Math.random() * Math.PI * 2,
    va: (Math.random() - 0.5) * 0.02,
    sway: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      p.y += p.vy;
      p.sway += 0.015;
      p.x += p.vx + Math.sin(p.sway) * 0.35;
      p.angle += p.va;
      if (p.y > h + 20) {
        p.y = -20;
        p.x = Math.random() * w;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }
  tick();
})();
