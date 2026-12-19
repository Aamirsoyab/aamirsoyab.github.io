const SHOW_AMARSHARE = false;
const projectVisible = i => SHOW_AMARSHARE || projects[i][0] !== "AmarShare";

const $ = (s) => document.querySelector(s),
  on = (s, f) => ($(s).onclick = f);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const github = "https://github.com/Aamirsoyab/";
const projects = [
  [
    "FedHealth",
    "Research",
    "PyTorch",
    "Skin lesion classification with images and clinical data",
    "A lesion image captures texture and colour. Can patient context help distinguish classes that look alike?",
    "My undergraduate research combines a ConvNeXt image encoder and a transformer for structured clinical features. Cross-attention lets the model relate the two inputs. I track macro F1 and melanoma recall because overall accuracy can hide missed minority classes. This is a research prototype with no clinical deployment.",
  ],
  [
    "AmarShare",
    "Web",
    "JavaScript",
    "A portfolio tracker for the Dhaka Stock Exchange",
    "How much did a position cost across multiple purchases, and how does its value change with the market?",
    "I designed a dashboard around transaction history. It separates purchase cost from market value and brings individual positions together in a portfolio overview. Price dates matter when the exchange is closed.",
  ],
  [
    "ShopBolt",
    "Web",
    "PHP · MySQL",
    "Buying books and electronics, renting camera gear",
    "A camera may be needed for a weekend, while a book is usually bought outright.",
    "Our noobCoders team designed a marketplace for both purchases and rentals. Product categories and search help shoppers navigate the catalogue. We used PHP, Bootstrap and MySQL for the storefront and its data.",
    "ShopBolt_noobCoders",
  ],
  [
    "RAED Inventory",
    "Web",
    "Inventory systems",
    "A configurable inventory management demo",
    "A shop needs one place to review what is available before taking a new order.",
    "I built a browser demo for exploring inventory operations. Configurable views let a shop organise its stock and review product information.",
    "https://raed-ims.vercel.app/",
  ],
  [
    "BotEmChat",
    "Web",
    "Shopping assistant",
    "A customer messaging lab for four shops",
    "How can shops test customer conversations before connecting a live inbox?",
    "The client lab simulates customer messages for four shops and keeps test conversations in the browser.",
  ],
  [
    "DOR",
    "Data",
    "PostgreSQL",
    "Tracing a buyer order through to shipment",
    "How can different departments refer to the same order without retyping the buyer’s information?",
    "I mapped order and shipment records through primary and foreign keys. Following those relationships shows how a department can find the records it needs.",
  ],
  [
    "Customer behaviour",
    "Data",
    "SQL · Power BI",
    "From raw customer records to a dashboard",
    "Raw business records can contain gaps that distort comparisons.",
    "I explored the dataset in Python, checked its quality, queried cleaned data in SQL Server and organised the results in a Power BI dashboard.",
    "Customer_Behavior_Analysis",
  ],
  [
    "Notes",
    "Web",
    "Django · React",
    "A private workspace for personal notes",
    "A shared service needs to keep each person’s notes tied to their own account.",
    "I connected a React interface to Django REST Framework. The app uses JWT authentication and stores notes in Microsoft SQL Server.",
    "Django-React-Full-Stack-Note-App",
  ],
  [
    "CSS Playground",
    "Web",
    "HTML · CSS",
    "Live comparisons for learning CSS",
    "A CSS property is easier to understand when its effect is visible beside the rule.",
    "I organised examples by property family. Each exercise pairs an editable rule with a before-and-after browser preview.",
  ],
  [
    "My Portfolio",
    "Web",
    "HTML · CSS · JavaScript",
    "An interactive home for my software and research",
    "How can a visitor quickly find the work that interests them?",
    "I built separate pages for my profile and projects. Visitors can choose a viewing mode, filter projects and run JavaScript demos in the browser. The site runs on GitHub Pages.",
    "aamirsoyab.github.io",
  ],
];
const art = (i) => 'url("assets/' + (i < 0 ? "dhaka" : "work" + i) + '.webp")';
const demoPages = [
  "fedhealth",
  null,
  "shopbolt",
  null,
  null,
  "dor",
  "customer",
  "notes",
  "css",
];
const demoHints = [
  "E13 validation results · Explore saved metrics only",
  "Sample trades · Historical prices · Browser storage",
  "Simulated store · Sample prices and checkout",
  "RAED IMS · Choose a demo account",
  "Client lab · Sign in with the sample details",
  "Interactive database diagrams and SQL examples",
  "Interactive web edition · Original shopping dataset",
  "Local React demo · Notes stay in this browser",
  "Editable CSS examples",
  "Portfolio home",
];
const shot = (i) =>
  `<span class="projectShot" role="img" aria-label="${projects[i][0]} demo screenshot" style="background-position:${(i % 2) * 100}% ${Math.floor(i / 2) * 25}%"></span>`;
const hasDemo = i => i === 9 || i === 3 || Boolean(demoPages[i]);
function runDemo(i) {
  if (!hasDemo(i)) return study(i);
  const url =
      i === 3
        ? projects[i][6]
        : i === 9
          ? "index.html"
          : "demos/" + demoPages[i] + ".html",
    name = projects[i][0];
  openView(
    `<div class="runner"><div class="runHead"><span>${demoHints[i]}</span><h2 id="title">${name}</h2></div><iframe title="${name} live demo" src="${url}" allowfullscreen></iframe><div class="runControls"><button id="again">Restart</button><button id="details">Details</button><a href="${url}" target="_blank" rel="noopener">Open in new tab ↗</a></div></div>`,
  );
  on("#again", () => ($(".runner iframe").src = url));
  on("#details", () => study(i));
}
const modal = $("dialog"),
  article = $("article");
let timer, source;
function openView(html) {
  if (!modal.open) source = document.activeElement;
  article.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $("#close").focus({ preventScroll: true });
}
on("#close", () => modal.close());
modal.onclose = () => {
  clearInterval(timer);
  article.innerHTML = "";
  source?.focus({ preventScroll: true });
};
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
function study(i) {
  const [title, category, stack, summary, problem, approach, link] =
      projects[i],
    demo = link?.startsWith("https");
  openView(
    shot(i) +
      `<div class="text"><h2 id="title">${title}</h2>` +
      category +
      " · " +
      stack +
      "<h3>" +
      summary +
      "</h3><p>" +
      problem +
      "</p><p>" +
      approach +
      '</p><div class="row">' +
      (hasDemo(i) ? '<button class="gold" id="launch">Live demo →</button>' : '') +
      (link && !demo
        ? `<a class="line" href="${github + link}" target="_blank" rel="noopener">Source code ↗</a>`
        : "") +
      (i === 0
        ? '<button id="pipeline" class="line">Explore model ↓</button>'
        : "") +
      '<button id="another">Next project →</button></div></div>',
  );
  if (hasDemo(i)) on("#launch", () => runDemo(i));
  if (!i)
    on("#pipeline", () => {
      modal.close();
      location.hash = "research";
      $("#research").scrollIntoView();
    });
  const sequence = projectOrder.includes(i)
    ? projectOrder
    : [...projects.keys()].filter(projectVisible);
  if (sequence.length < 2) $("#another").hidden = true;
  on("#another", () =>
    study(sequence[(sequence.indexOf(i) + 1) % sequence.length]),
  );
}
let projectOrder = [];
if ($("#headline")) {
  const scenes = [
    ["Dhaka, Bangladesh", "Soyab Ansari", "Software developer & ML researcher"],
    ["Research", "Machine learning", "Combining images and clinical data"],
    [
      "Development",
      "Web applications",
      "JavaScript, React and Django REST Framework",
    ],
  ];
  let scene = 0;
  function show(n) {
    scene = (n + 3) % 3;
    const [tag, title, sub] = scenes[scene];
    $("#sky").style.setProperty(
      "--art",
      (scene ? "linear-gradient(90deg,#020912ed,#030d1666)," : "") +
        art(scene - 1),
    );
    $("#headline").innerHTML =
      '<div class="scene"><small>' +
      tag +
      "</small><h1>" +
      title +
      "<span>.</span></h1><p>" +
      sub +
      "</p></div>";
    $("#cta").textContent = [
      "View projects →",
      "Explore research →",
      "View web apps →",
    ][scene];
    $("#count").innerHTML = "<b>0" + (scene + 1) + "</b> / 03";
  }
  show(0);
  on("#next", () => show(scene + 1));
  on("#prev", () => show(scene - 1));
  on(
    "#cta",
    () => (location.href = "projects.html" + ["", "#research", "#web"][scene]),
  );
  if (!reduced)
    $("#home").onpointermove = (e) => {
      if (e.pointerType === "mouse")
        $("#sky").style.transform =
          "translate(" +
          (e.clientX / innerWidth - 0.5) * 16 +
          "px," +
          (e.clientY / innerHeight - 0.5) * 9 +
          "px)";
    };
  on("#play", () => {
    openView(
      '<div class="cinema"><div id="frame"></div><progress max="120" value="0" aria-label="Intro progress"></progress><div class="row"><button id="pause">Pause</button><button id="replay">Replay</button><button id="skip">Skip →</button></div></div>',
    );
    let tick = 0,
      paused = reduced;
    function frame() {
      const k = Math.min(2, Math.floor(tick / 40)),
        [tag, title, sub] = scenes[k];
      $(".cinema").style.setProperty("--art", art(k - 1));
      $("#frame").innerHTML =
        '<div class="scene"><small>' +
        tag +
        '</small><h2 id="title">' +
        title +
        "</h2><p>" +
        sub +
        "</p></div>";
      $("progress").value = tick;
      $("#pause").textContent = paused ? "Play" : "Pause";
    }
    frame();
    on("#pause", () => {
      if (tick === 120) {
        tick = 0;
        paused = false;
        frame();
      } else {
        paused = !paused;
        $("#pause").textContent = paused ? "Play" : "Pause";
      }
    });
    on("#replay", () => {
      tick = 0;
      paused = false;
      frame();
    });
    on("#skip", () => modal.close());
    timer = setInterval(() => {
      if (paused) return;
      $("progress").value = ++tick;
      if (tick === 120) {
        paused = true;
        $("#pause").textContent = "Play";
        $("#skip").textContent = "Close";
      } else if (tick % 40 === 0) frame();
    }, 100);
  });
}
function remember(key, value, storage = "localStorage") {
  try {
    if (value) window[storage].setItem(key, value);
    return window[storage].getItem(key);
  } catch {
    return null;
  }
}
function theme(light) {
  document.body.classList.toggle("light", light);
  $("#theme").textContent = light ? "☾" : "☼";
}
theme(remember("sa-theme") === "light");
on("#theme", () => {
  let light = !document.body.classList.contains("light");
  theme(light);
  remember("sa-theme", light ? "light" : "dark");
});
on("#menu", () =>
  $("#menu").setAttribute(
    "aria-expanded",
    $("#links").classList.toggle("open"),
  ),
);
on("#links", () => {
  if ($("#links").classList.contains("open")) $("#menu").click();
});
if ($("#grid")) {
  const mode = $("#mode"),
    grid = $("#grid");
  const categories = {
    all: "All",
    web: "Web apps",
    data: "Data & SQL",
    research: "AI & ML",
    javascript: "JavaScript Mini Projects",
  };
  const hashes = { Web: "web", Research: "research", Data: "data" };
  let category = "all";
  function render() {
    const ids = [
      ...new Set([
        9,
        ...[
          [0, 1, 2],
          [2, 7, 0],
          [7, 2, 6],
          [0, 6, 5],
        ][mode.selectedIndex],
        ...projects.keys(),
      ]),
    ].filter((i) => projectVisible(i) &&
      (category === "all" || category === hashes[projects[i][1]]));
    projectOrder = ids;
    grid.innerHTML = ids
      .map((i) => {
        const [name, type, stack, summary] = projects[i];
        return `<div class="card" data-index="${i}"><button class="info" aria-label="${name} details">${shot(i)}<span class="meta">${type}　/　${stack}</span><strong>${name}</strong><span class="summary">${summary}</span></button><div class="demoActions">${hasDemo(i) ? `<button class="trial" aria-label="Live demo of ${name}">Live demo →</button>` : ""}<button class="more" aria-label="About ${name}">Details</button></div></div>`;
      })
      .join("");
    grid.scrollLeft = 0;
    grid.onclick = (e) => {
      const b = e.target.closest("button");
      if (b)
        (b.matches(".trial") ? runDemo : study)(
          +b.closest(".card").dataset.index,
        );
    };
    grid.hidden = category === "javascript";
    $("#javascript").hidden = category !== "javascript";
    $("#research").hidden = category !== "research";
    $("#activitySection").hidden =
      category !== "all" && location.hash !== "#activity";
    $("#filters")
      .querySelectorAll("button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", b.dataset.key === category),
      );
  }
  for (const [key, name] of Object.entries(categories)) {
    const b = document.createElement("button");
    b.textContent = name;
    b.dataset.key = key;
    b.onclick = () => {
      if (category !== key) {
        history.pushState(
          null,
          "",
          key === "all" ? "projects.html" : "#" + key,
        );
        category = key;
        render();
      }
    };
    $("#filters").append(b);
  }
  function route() {
    if (modal.open) modal.close();
    const hash = location.hash.slice(1);
    category = Object.hasOwn(categories, hash) ? hash : "all";
    render();
    if (["activity", "research"].includes(hash))
      requestAnimationFrame(() =>
        document.getElementById(hash)?.scrollIntoView(),
      );
  }
  addEventListener("hashchange", route);
  mode.onchange = () => {
    remember("sa-view", mode.value, "sessionStorage");
    $("#focus").innerHTML = [
      "",
      "<b>ULAB · Computer Science and Engineering</b><p>Web development with Django and React, data analysis with SQL and research in PyTorch.</p><button>View résumé →</button>",
      "<b>Explore the code</b><p>Start with authenticated APIs, a team marketplace or a SQL analysis workflow.</p><button>Public repositories ↓</button>",
      "<b>Multimodal classification</b><p>Explore how image features and clinical variables interact in FedHealth.</p><button>Inspect the architecture ↓</button>",
    ][mode.selectedIndex];
    if (mode.selectedIndex)
      on("#focus button", () =>
        mode.selectedIndex === 1
          ? $("#cv").click()
          : (location.hash =
              mode.selectedIndex === 2 ? "activity" : "research"),
      );

    render();
  };
  mode.value = remember("sa-view", null, "sessionStorage") || "Explorer";
  if (mode.selectedIndex < 0) mode.selectedIndex = 0;
  mode.onchange();
  route();
  grid.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      const n = grid.children.length;
      grid.children[
        ([...grid.children].indexOf(e.target.closest(".card")) +
          (e.key === "ArrowRight" ? 1 : -1) +
          n) %
          n
      ]
        .querySelector(".info")
        .focus();
    }
  };
  on("#study", () => study(0));
  const methods = [
    [
      "ConvNeXt image encoder",
      "A dermoscopic image passes through ConvNeXt. The encoder learns visual features such as colour and texture that can also be evaluated in an image-only baseline.",
    ],
    [
      "FT-Transformer",
      "Age, sex and lesion location enter a separate tabular encoder. Each field has its own representation, which lets the transformer model relationships between fields.",
    ],
    [
      "Cross-attention",
      "The model links visual features to clinical context before predicting one of seven classes. I compare macro F1 and melanoma recall on matching data splits to evaluate the contribution of each input.",
    ],
  ];
  const steps = [...document.querySelectorAll("#steps button")];
  steps.forEach(
    (b, i) =>
      (b.onclick = () => {
        document
          .querySelectorAll(".flow circle")
          .forEach(
            (node, j) => (node.style.fill = j === i ? "#ffbe53" : "#0a2631"),
          );
        steps.forEach((x) => x.setAttribute("aria-pressed", x === b));
        $("#method").innerHTML =
          "<h3>" + methods[i][0] + "</h3><p>" + methods[i][1] + "</p>";
      }),
  );
  steps[0].click();
  const repos = projects.filter((p,i) => projectVisible(i) && p[6] && !p[6].startsWith("http"));
  $("#activity").innerHTML = repos
    .map((p) => '<a href="' + github + p[6] + '">' + p[0] + " →</a>")
    .join("");
  fetch("https://api.github.com/users/Aamirsoyab/repos?sort=pushed")
    .then((r) => r.json())
    .then((data) => {
      repos.forEach((p, i) => {
        const repo = data.find((x) => x.name === p[6]);
        if (repo?.pushed_at)
          $("#activity").children[i].textContent =
            p[0] + " · Updated " + repo.pushed_at.slice(0, 10) + " →";
      });
    })
    .catch(() => {});
}
on("#cv", () => {
  openView(
    '<div class="text"><h2 id="title">Soyab Ansari</h2><p>Software developer & ML researcher · Dhaka, Bangladesh<br><a href="' +
      github +
      '">github.com/Aamirsoyab</a></p><h3>Education</h3><p>BSc in Computer Science and Engineering, in progress<br>University of Liberal Arts Bangladesh</p><h3>Technical skills</h3><p>Python, PyTorch, Django REST Framework, React, JavaScript, SQL Server and Power BI</p><h3>Selected projects</h3>' +
      [0, 7, 2, 6].filter(projectVisible)
        .map(
          (i) =>
            "<p><b>" +
            projects[i][0] +
            "</b> — " +
            projects[i][3] +
            ". " +
            projects[i][2] +
            (i === 2 ? " · Team project" : "") +
            "</p>",
        )
        .join("") +
      '<button class="gold" id="print">Print / Save PDF</button></div>',
  );
  on("#print", () => window.print());
});
