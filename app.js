(function () {
  const STICKY_COPY = {
    automate: {
      kicker: "01 // AUTOMATE",
      text: "Turn repetitive research, file prep, and nightly checks into repeatable background runs with human approval before anything leaves the machine.",
      href: "#workflow-switcher",
      linkText: "See 4-step workflow ->"
    },
    create: {
      kicker: "02 // CREATE",
      text: "Produce plain-English emergency guides, original instrumental music catalogs, and 35mm visuals on owned Mac Mini and workstation GPUs.",
      href: "#track-quiet-hours",
      linkText: "See Quiet Hours studio ->"
    },
    ship: {
      kicker: "03 // SHIP",
      text: "Release real native iPhone software and working tools into users' hands instead of leaving interesting AI demos sitting in local terminal tabs.",
      href: "#track-fallback",
      linkText: "Explore FALLBACK iOS ->"
    },
    grow: {
      kicker: "04 // GROW",
      text: "Share unedited build logs showing every win, fix, and guardrail so creators and businesses can adopt practical AI without hype.",
      href: "#track-build-logs",
      linkText: "Follow @runningonagents ->"
    }
  };

  const FOLDERS = {
    education: {
      plate: "./assets/v2/plate-leverage-bust.jpg",
      alt: "Classical statue wearing glowing coral visor representing practical AI leverage",
      plateLabel: "FILE_01 // LEVERAGE_OVERVIEW.RAW",
      plateStat: "70% FILLED",
      kicker: "FOLDER 01 // AI EDUCATION",
      title: "AI Education (Plain English)",
      desc: "Clear breakdowns showing how multi-agent workflows, local workstation models, and verification gates actually work without hype.",
      proof: "BEFORE (Single Prompt): \"Sounds plausible, zero sources cited.\"\nAFTER (Verified Brief): \"Public guidance cited, Grade 6 clarity, offline check passed.\"",
      bars: 7,
      meterText: "7/10 · FIELD GUIDES",
      ctaText: "Watch Walkthroughs on YouTube ->",
      ctaHref: "https://www.youtube.com/@runningonagents",
      external: true
    },
    builds: {
      plate: "./assets/v2/plate-builds-horizon.jpg",
      alt: "Warm coral retro sun setting behind purple wireframe digital mountains",
      plateLabel: "FILE_02 // BUILDS_IN_PUBLIC.LOG",
      plateStat: "80% FILLED",
      kicker: "FOLDER 02 // BUILDS (IN PUBLIC)",
      title: "Builds (in Public)",
      desc: "Unedited 30 to 90 second recordings of real agents finishing code, research, and media tasks on macOS and local GPUs.",
      proof: "01 Inbox Triage Agent    | Finished in production\n02 Nightly Research Run  | Auto-brief delivered\n03 iOS Release Pre-Check | Zero blocking issues",
      bars: 8,
      meterText: "8/10 · LIVE BUILD LOGS",
      ctaText: "Follow Build Logs on X ->",
      ctaHref: "https://x.com/runningonagents",
      external: true
    },
    automation: {
      plate: "./assets/v2/hero-crt-workbench.jpg",
      alt: "Vintage desktop monitor and workstation pipeline controller",
      plateLabel: "FILE_03 // AUTOMATION_SYSTEMS.SH",
      plateStat: "90% FILLED",
      kicker: "FOLDER 03 // AUTOMATION & SYSTEMS",
      title: "Automation & Systems",
      desc: "Owned hardware pipelines where separate specialist agents draft, render, fact-check, and pause for human sign-off before shipping.",
      proof: "GATE 1: Written Spec Locked  ->  GATE 2: Specialist Build\nGATE 3: Independent Checker  ->  GATE 4: Human Review First",
      bars: 9,
      meterText: "9/10 · STUDIO PIPELINE",
      ctaText: "Inspect 4-Step Pipeline ->",
      ctaHref: "#workflow-switcher",
      external: false
    },
    usecases: {
      plate: "./assets/v2/plate-fallback-moon.jpg",
      alt: "Coral twilight clouds framing a moonlit sky backdrop for FALLBACK offline app",
      plateLabel: "FILE_04 // USE_CASES.APP",
      plateStat: "100% SHIPPED",
      kicker: "FOLDER 04 // REAL-WORLD USE CASES",
      title: "Real-World Use Cases",
      desc: "Working consumer iOS software and original audio channels shipped directly out of this workspace, built for everyday reliability.",
      proof: "FALLBACK iOS: 284 offline safety guides (0 cell bars needed)\nQUIET HOURS: Original instrumental study & calm focus streams",
      bars: 10,
      meterText: "10/10 · SHIPPED PRODUCTS",
      ctaText: "Open FALLBACK Overview ->",
      ctaHref: "./fallback/",
      external: false
    }
  };

  const PIPELINE_STEPS = {
    brief: {
      kicker: "STEP 01 // WRITTEN SPEC BEFORE GENERATION",
      title: "Start with a plain-English goal and strict rules.",
      desc: "Every project opens with a clear written brief defining who the output helps, what verified public sources are allowed, and privacy boundaries.",
      proof: "EXAMPLE BRIEF: Power Outage First-Hour Card\nREADABILITY: Grade 6 active verbs\nSOURCES: FEMA, FoodSafety.gov, Ready.gov\nBOUNDARY: Must open completely with 0 signal bars"
    },
    build: {
      kicker: "STEP 02 // SPECIALIST AGENTS WORK IN PARALLEL",
      title: "Split writing, app code, and visuals across specialists.",
      desc: "Instead of asking one chat window to guess everything at once, dedicated agents handle crisp copywriting, native SwiftUI code, and workstation visual design.",
      proof: "COPY AGENT: Drafts 3 clear action steps + CO warning\nCODE AGENT: Indexes card inside offline SQLite\nDESIGN AGENT: Checks typography, sizing, and contrast"
    },
    verify: {
      kicker: "STEP 03 // ADVERSARIAL FACT & CODE AUDIT",
      title: "A separate verifier checks every claim before you see it.",
      desc: "An independent read-only checker tests file paths, console logs, and source numbers against the brief so broken code or hallucinated claims never slide through.",
      proof: "FACT CHECK: 4h fridge / 48h packed freezer [PASS]\nOFFLINE CHECK: 0 network calls in Airplane Mode [PASS]\nCONSOLE AUDIT: 0 JS runtime errors [PASS]"
    },
    ship: {
      kicker: "STEP 04 // HUMAN SIGN-OFF & LIVE SHIPPING",
      title: "Review visually, ship to users, and show your work.",
      desc: "Nothing publishes automatically without final approval on real hardware. Once shipped, the clean end-to-end build becomes a real walkthrough.",
      proof: "LIVE SOFTWARE: FALLBACK iOS + Offline Topo Maps\nLIVE SUPPORT: support@runningonagents.com\nBUILD LOGS: @runningonagents (X / YouTube / IG / TikTok)"
    }
  };

  function initStickyNote() {
    const btns = document.querySelectorAll(".sticky-item");
    const kEl = document.getElementById("sticky-k");
    const vEl = document.getElementById("sticky-v");
    const aEl = document.getElementById("sticky-link");
    const meterWrap = document.getElementById("hero-meter-bars");
    const meterText = document.getElementById("hero-meter-text");
    if (!btns.length || !kEl || !vEl || !aEl) return;

    function refreshMeter() {
      if (!meterWrap || !meterText) return;
      const checkedCount = document.querySelectorAll('.sticky-item[aria-checked="true"]').length;
      const filled = 2 + checkedCount * 2;
      const blocks = meterWrap.querySelectorAll(".seg-block");
      blocks.forEach(function (blk, idx) {
        blk.classList.toggle("is-on", idx < filled);
      });
      meterText.textContent = filled + "/10 LEVERAGE ACTIVE";
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-sticky");
        const isChecked = btn.getAttribute("aria-checked") === "true";
        const nextChecked = !isChecked;
        btn.setAttribute("aria-checked", nextChecked ? "true" : "false");
        const box = btn.querySelector(".chk-box");
        if (box) box.textContent = nextChecked ? "[x]" : "[ ]";

        btns.forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");

        const info = STICKY_COPY[key];
        if (info) {
          kEl.textContent = info.kicker;
          vEl.textContent = info.text;
          aEl.textContent = info.linkText;
          aEl.setAttribute("href", info.href);
        }
        refreshMeter();
      });
    });
    refreshMeter();
  }

  function initFolderExplorer() {
    const btns = document.querySelectorAll(".folder-btn");
    const plateImg = document.getElementById("exp-plate-img");
    const plateLbl = document.getElementById("exp-plate-label");
    const plateStat = document.getElementById("exp-plate-stat");
    const kickerEl = document.getElementById("exp-kicker");
    const titleEl = document.getElementById("exp-title");
    const descEl = document.getElementById("exp-desc");
    const proofEl = document.getElementById("exp-proof");
    const barEl = document.getElementById("exp-meter-bars");
    const barTxtEl = document.getElementById("exp-meter-text");
    const ctaEl = document.getElementById("exp-cta");
    if (!btns.length || !plateImg || !titleEl) return;

    function selectFolder(key) {
      const data = FOLDERS[key];
      if (!data) return;
      btns.forEach(function (b) {
        const active = b.getAttribute("data-folder") === key;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      plateImg.src = data.plate;
      plateImg.alt = data.alt;
      plateLbl.textContent = data.plateLabel;
      plateStat.textContent = data.plateStat;
      kickerEl.textContent = data.kicker;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      proofEl.textContent = data.proof;
      if (barEl) {
        const blocks = barEl.querySelectorAll(".seg-block");
        blocks.forEach(function (blk, idx) {
          blk.classList.toggle("is-on", idx < data.bars);
        });
      }
      if (barTxtEl) barTxtEl.textContent = data.meterText;
      ctaEl.textContent = data.ctaText;
      ctaEl.setAttribute("href", data.ctaHref);
      if (data.external) {
        ctaEl.setAttribute("target", "_blank");
        ctaEl.setAttribute("rel", "noopener noreferrer");
      } else {
        ctaEl.removeAttribute("target");
        ctaEl.removeAttribute("rel");
      }
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectFolder(btn.getAttribute("data-folder"));
      });
    });
  }

  function initPipelineSwitcher() {
    const tabs = document.querySelectorAll(".pipe-tab");
    const kickerEl = document.getElementById("pipe-kicker");
    const titleEl = document.getElementById("pipe-title");
    const descEl = document.getElementById("pipe-desc");
    const proofEl = document.getElementById("pipe-proof");
    if (!tabs.length || !titleEl) return;

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const key = tab.getAttribute("data-pipe");
        const d = PIPELINE_STEPS[key];
        if (!d) return;
        tabs.forEach(function (t) {
          const on = t === tab;
          t.classList.toggle("is-active", on);
          t.setAttribute("aria-selected", on ? "true" : "false");
        });
        kickerEl.textContent = d.kicker;
        titleEl.textContent = d.title;
        descEl.textContent = d.desc;
        proofEl.textContent = d.proof;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initStickyNote();
    initFolderExplorer();
    initPipelineSwitcher();
  });
})();
