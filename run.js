const id = Number(new URLSearchParams(location.search).get("id")),
  q = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  root = q("#demo"),
  title = miniProjects[id - 1]?.[0],
  label = "Project " + String(id).padStart(2, "0") + " · " + title;
document.title = label;
if (self === top) {
  q("#top strong").textContent = label;
  q("#restart").href = location.href;
  root.style.setProperty("--height", "calc(100dvh - 62px)");
} else q("#top").remove();
const show = (html, bg, ink = "#fff") => {
  root.innerHTML = html;
  if (bg) {
    root.style.background = bg;
    root.style.color = ink;
  }
};
const css = (t) => {
  let el = document.createElement("style");
  el.textContent = t;
  document.head.append(el);
};
const list = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""),
  buttons = (names, fn) =>
    all(names).forEach((b, i) => (b.onclick = (e) => fn(i, b, e))),
  click = (s, f) => (q(s).onclick = f),
  photo = (el, i) => {
    el.style.backgroundImage = "url(" + photos[i] + ")";
    el.classList.add("pic");
  },
  rand = (n) => Math.floor(Math.random() * n),
  pad = (n) => String(n).padStart(2, "0");
const save = (k, v) => {
    try {
      localStorage.setItem("mini-" + k, JSON.stringify(v));
    } catch {}
  },
  read = (k) => {
    try {
      return JSON.parse(localStorage.getItem("mini-" + k)) || [];
    } catch {
      return [];
    }
  };
const json = async (url, opts = {}) => {
  const r = await fetch(url, { signal: AbortSignal.timeout(5500), ...opts });
  if (!r.ok) throw Error();
  return r.json();
};
const sheet = (t) => '<div class="sheet">' + t + "</div>",
  btns = (a) => a.map((x) => "<button>" + x + "</button>").join(""),
  flow = (a, f) => {
    show('<div class="row">' + btns(a) + "</div>");
    buttons("#demo button", f);
  };
const names = [
  "Blue skies",
  "Kingfisher",
  "In flight",
  "Wildlife",
  "Winter city",
  "Desert",
  "City lights",
  "After dark",
];
function run() {
  switch (id) {
    case 1: {
      show('<div class="panels">' + btns(names.slice(3)) + "</div>");
      css(
        ".panels{width:100%;display:flex;gap:1.5%;height:65dvh}.panels button{overflow:hidden;min-width:0;flex:1;border-radius:30px;transition:flex .65s;padding:0;font-size:0;display:flex;align-items:end;justify-content:center;text-shadow:0 2px 5px #000}.panels .active{flex:8;font-size:21px;padding-bottom:28px}",
      );
      all(".panels button").forEach((b, i) => {
        photo(b, i + 3);
        b.setAttribute("aria-label", names[i + 3]);
        b.onclick = () => {
          all(".panels button").forEach((x) =>
            x.classList.toggle("active", b === x),
          );
        };
      });
      q(".panels button").click();
      break;
    }
    case 2: {
      show(
        '<div class="steps">' +
          list(4, (i) => "<b>" + (i + 1) + "</b>") +
          '</div><div class="row">' +
          btns(["Prev", "Next"]) +
          "</div>",
      );
      css(
        ".steps{width:min(370px,100%);display:flex;justify-content:space-between;position:relative;background:linear-gradient(to right,#328dd9 var(--step),#ccd3dd 0) center/100% 5px no-repeat}.steps b{background:white;line-height:32px;width:40px;border:4px solid #ccd3dd;border-radius:50%;transition:.3s}",
      );
      let n = 0;
      function update() {
        q(".steps").style.setProperty("--step", (n * 100) / 3 + "%");
        all("b").forEach(
          (x, i) => (x.style.borderColor = i <= n ? "#328dd9" : ""),
        );
        all("button").forEach((x, i) => (x.disabled = i ? n === 3 : n === 0));
      }
      buttons("button", (i) => {
        n += i ? 1 : -1;
        update();
      });
      update();
      break;
    }
    case 3:
    case 25:
    case 45: {
      const items = ["Home", "Gallery", "About"];
      show(
        "<aside>" +
          btns(items) +
          '</aside><button id="menu" aria-label="Toggle navigation">☰</button><article>' +
          list(
            3,
            (i) =>
              "<section><h1>" +
              ["A walk through Dhaka", "Gallery", "About this project"][i] +
              "</h1><p>" +
              [
                "Follow the streets from a busy intersection to the river at dusk.",
                "A change of light can turn a familiar street into a different place.",
                "This navigation experiment uses CSS transforms, click events and scrolling.",
              ][i] +
              "</p><div></div></section>",
          ) +
          "</article>",
        "#222",
      );
      css(
        "main{padding:0;height:var(--height,100dvh)}article{width:100%;height:100%;overflow:auto;background:#fafafa;color:#1b2234;transform-origin:top left;transition:.55s;scroll-behavior:smooth}section{min-height:100%;padding:85px 7% 25px;text-align:left}section div{height:44dvh;margin-top:20px;border-radius:8px}aside{display:flex;flex-direction:column;position:absolute;left:0;top:0;bottom:0;justify-content:center;width:160px}aside button,#menu{background:transparent}#menu{position:absolute;top:9px;left:9px;z-index:4;background:#ce3a45;font-size:21px}.open article{transform:rotate(-19deg)}",
      );
      all("section div").forEach((e, i) => photo(e, [6, 4, 5][i]));
      if (id === 3)
        css(
          "aside{justify-content:flex-end;bottom:25px;width:94px}.open article{transform:rotate(-24deg) translateX(48px)}",
        );
      if (id === 45) {
        css(
          "aside{background:white;border-right:15px solid #e50914;box-shadow:10px 0 #222;z-index:3;transform:translateX(-120%);transition:.5s;width:68%}aside button{color:#222}.open aside{transform:none}.open article{transform:none}",
        );
        q("h1").textContent = "Netflix navigation";
      }
      if (id === 25) {
        css(
          "aside{flex-direction:row;width:100%;height:64px;z-index:3;align-items:center;background:#10191f;transition:.4s}.scrolled{background:white;box-shadow:0 2px 9px #0002;height:48px}.scrolled button{color:#222}#menu{display:none}",
        );
        q("article").onscroll = (e) =>
          q("aside").classList.toggle("scrolled", e.target.scrollTop > 55);
      }
      click("#menu", (e) => {
        e.target.textContent = root.classList.toggle("open") ? "×" : "☰";
      });
      buttons("aside button", (i) => {
        root.classList.remove("open");
        q("#menu").textContent = "☰";
        q("article").scrollTo(0, all("section")[i].offsetTop);
      });
      break;
    }
    case 4:
      show(
        '<div class="row"><input type="search" placeholder="Search…" aria-label="Search"><button aria-label="Toggle search">⚲</button></div>',
        "#7152e6",
      );
      css(
        "input{transition:.4s;width:0;padding-inline:0;border:none}input.open{width:min(210px,55vw);padding:12px}button{font-size:22px;transform:rotate(-45deg)}",
      );
      click("button", () => {
        if (q("input").classList.toggle("open")) q("input").focus();
      });
      break;
    case 5: {
      show(
        '<div class="fill"></div><h1 style="position:relative;text-shadow:0 2px 9px black"></h1>',
        "#222",
      );
      photo(q(".fill"), 7);
      let n = 0,
        t = setInterval(() => {
          q("h1").textContent = ++n + "%";
          q("h1").style.opacity = 1 - n / 100;
          q(".fill").style.filter = "blur(" + (100 - n) / 4 + "px)";
          if (n === 100) clearInterval(t);
        }, 32);
      break;
    }
    case 6:
      show(
        "<h2>Scroll to see the animation ↓</h2>" +
          [
            "Home",
            "About us",
            "Services",
            "Work",
            "People",
            "Our story",
            "Contact",
          ]
            .map((x) => "<h1>" + x + "</h1>")
            .join(""),
        "#fff6db",
        "#233",
      );
      css(
        "main{justify-content:flex-start}h1{padding:55px 0;width:min(420px,95%);background:#347cb2;color:white;border-radius:12px;transform:translateX(135%);transition:.5s}h1:nth-child(even){transform:translateX(-135%)}main h1.in{transform:none}",
      );
      all("h1").forEach((x) =>
        new IntersectionObserver(
          (a) => x.classList.toggle("in", a[0].isIntersecting),
          { rootMargin: "0px 1000px -35px 1000px" },
        ).observe(x),
      );
      break;
    case 7:
      show(
        ["PlayStation 5", "Xbox Series X"]
          .map(
            (x, i) =>
              "<section><h2>" +
              x +
              '</h2><a href="https://www.' +
              (i
                ? "xbox.com/en-US/consoles/xbox-series-x"
                : "playstation.com/en-us/ps5/") +
              '" target="_blank" rel="noopener">Buy now ↗</a></section>',
          )
          .join(""),
        "#121321",
      );
      css(
        "main{flex-direction:row;padding:0;gap:0}section{height:var(--height,100dvh);flex:1;display:grid;align-content:center;gap:24px;transition:.55s;min-width:0;text-shadow:0 2px 7px #000;box-shadow:inset 0 0 0 100vw #37258ba8}section+section{box-shadow:inset 0 0 0 100vw #15221f99}section:hover,section:focus-within{flex:2}section a{margin:auto;text-decoration:none;padding:10px;border:2px solid white}h2{font-size:clamp(17px,3vw,34px)}",
      );
      all("section").forEach((x, i) => photo(x, i ? "Xbox.png" : "PS.png"));
      break;
    case 8:
    case 39:
    case 41: {
      const verify = id === 41;
      show(
        '<div class="fill"></div><form class="sheet" style="position:relative"><h2>' +
          {
            8: "Please log in",
            39: "Password length",
            41: "Verify your account",
          }[id] +
          '</h2><p class="muted">' +
          (verify
            ? "Demo code: 123456"
            : "Practice form · Use sample details only.") +
          "</p>" +
          (verify
            ? '<div class="digits">' +
              list(
                6,
                (i) =>
                  '<input aria-label="Digit ' +
                  (i + 1) +
                  '" inputmode="numeric" pattern="[0-9]" required maxlength="1">',
              ) +
              "</div>"
            : ["Email", "Password"]
                .map(
                  (x, i) =>
                    '<label class="wave"><input required autocomplete="off" type="' +
                    (i ? "password" : "email") +
                    '" placeholder=" "><span>' +
                    [...x]
                      .map(
                        (c, j) =>
                          '<i style="transition-delay:' +
                          j * 38 +
                          'ms">' +
                          c +
                          "</i>",
                      )
                      .join("") +
                    "</span></label>",
                )
                .join("")) +
          "<button>" +
          (verify ? "Verify" : "Submit") +
          '</button><output role="status"></output></form>',
        "#2974a0",
      );
      css(
        ".digits{display:flex;gap:4px}.digits input{width:16%;padding:16px 0;text-align:center;font-size:23px}.wave{position:relative;margin-top:18px}.wave input{width:100%}.wave span{position:absolute;left:12px;pointer-events:none}.wave i{display:inline-block;font-style:normal;transition:.28s}.wave input:focus+span i,.wave input:not(:placeholder-shown)+span i{transform:translateY(-34px);color:#5344b9}",
      );
      if (verify) {
        const a = all("input");
        a.forEach((x, i) => {
          x.oninput = () => {
            x.value = x.value.replace(/[^0-9]/g, "");
            if (x.value) a[i + 1]?.focus();
          };
          x.onkeydown = (e) => {
            if (e.key === "Backspace" && !x.value) a[i - 1]?.focus();
          };
          x.onpaste = (e) => {
            e.preventDefault();
            [
              ...e.clipboardData
                .getData("text")
                .replace(/[^0-9]/g, "")
                .slice(0, 6),
            ].forEach((c, j) => (a[j].value = c));
            a[5].focus();
          };
        });
      }
      if (id === 39) {
        photo(q(".fill"), 4);
        const change = () =>
          (q(".fill").style.filter =
            "blur(" +
            Math.max(0, 22 - q("[type=password]").value.length * 2) +
            "px)");
        q("[type=password]").oninput = change;
        change();
      }
      q("form").onsubmit = (e) => {
        e.preventDefault();
        q("output").textContent = verify
          ? all("input")
              .map((x) => x.value)
              .join("") === "123456"
            ? "Verified in demo"
            : "Try 123456"
          : "Demo complete. No details sent.";
      };
      break;
    }
    case 9: {
      let audio = new Audio();
      show(
        '<h1>Sound board</h1><div class="row">' +
          btns([...Object.keys(sounds), "Stop"]) +
          "</div><output></output>",
        "#9056bc",
      );
      buttons("button", (i, b) => {
        audio.pause();
        q("output").textContent = "";
        if (sounds[b.textContent]) {
          audio.src = sounds[b.textContent];
          audio
            .play()
            .catch(() => (q("output").textContent = "Tap again to play"));
          q("output").textContent = "Playing " + b.textContent;
          audio.onended = () => (q("output").textContent = "");
        }
      });
      break;
    }
    case 10: {
      const jokes = [
        "Why did the bicycle fall over? It was two tired.",
        "What do clouds wear? Thunderwear.",
        "Why was the maths book sad? It had too many problems.",
        "How do you organise a space party? You planet.",
      ];
      let n = 0;
      show(
        sheet(
          "<b>Dad jokes</b><h2>" +
            jokes[0] +
            "</h2><button>Get another joke</button>",
        ),
        "#6066d9",
      );
      click("button", async () => {
        const index = ++n;
        q("h2").textContent = jokes[n % 4];
        try {
          let d = await json("https://icanhazdadjoke.com/", {
            headers: { Accept: "application/json" },
          });
          if (index === n && d.joke) q("h2").textContent = d.joke;
        } catch {}
      });
      break;
    }
    case 11:
      show(
        '<h2>Press a key to see its code</h2><input placeholder="Tap to type on mobile"><div class="row"></div>',
        "#e0e1e6",
        "#162339",
      );
      window.onkeydown = (e) => {
        q(".row").innerHTML = ["key", "keyCode", "code"]
          .map(
            (x) =>
              '<div class="sheet" style="width:125px">event.' +
              x +
              "<b></b></div>",
          )
          .join("");
        all("b").forEach(
          (b, i) =>
            (b.textContent = [
              e.key === " " ? "Space" : e.key,
              e.keyCode,
              e.code,
            ][i]),
        );
        q("input").value = "";
      };
      break;
    case 12:
      show(
        "<h2>Frequently asked questions</h2>" +
          [
            "Why do programmers prefer dark mode?|Light attracts bugs.",
            "What has keys but no locks?|A piano.",
            "Which language runs here?|JavaScript.",
            "How do I close an answer?|Select its heading again.",
          ]
            .map(
              (x) =>
                '<details class="sheet"><summary style="cursor:pointer">' +
                x.split("|")[0] +
                "</summary>" +
                x.split("|")[1] +
                "</details>",
            )
            .join(""),
      );
      break;
    case 13: {
      show(
        sheet(
          '<h2>Pick a random choice</h2><textarea placeholder="Tea, Coffee, Juice"></textarea><div class="row"></div><button>Pick one</button><output></output>',
        ),
        "#287fc3",
      );
      const t = q("textarea");
      t.oninput = () => {
        q(".row").replaceChildren();
        for (const v of t.value
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean)) {
          let s = document.createElement("b");
          s.textContent = v;
          q(".row").append(s);
        }
        q("output").textContent = "";
      };
      click("button", () => {
        const a = all(".row b");
        if (!a.length)
          return (q("output").textContent = "Enter some choices first");
        const winner = a[rand(a.length)];
        a.forEach((x) => (x.style.color = x === winner ? "#cd4524" : "#334"));
        q("output").textContent = winner.textContent;
        q("output").animate([{ opacity: 0 }, { opacity: 1 }], 450);
      });
      t.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          q("button").click();
        }
      };
      break;
    }
    case 14:
      show(
        '<div class="row"><div>' +
          btns(["Home", "Work", "About"]) +
          '</div><button id="toggle" aria-label="Toggle navigation">×</button></div><output>Home</output>',
        "linear-gradient(#cbf6fa 50%,#488af0 50%)",
      );
      css(
        ".row{background:white;padding:10px;border-radius:6px;gap:0;flex-wrap:nowrap}.row div{white-space:nowrap;overflow:hidden;width:200px;transition:.45s}.row div.shut{width:0}.row button{background:white;color:#283950;padding:9px}",
      );
      buttons(
        ".row div button",
        (i, b) => (q("output").textContent = b.textContent),
      );
      click(
        "#toggle",
        (e) =>
          (e.target.textContent = q(".row div").classList.toggle("shut")
            ? "☰"
            : "×"),
      );
      break;
    case 15: {
      show(
        '<div class="row">' +
          ["Followers", "Subscribers", "Fans"]
            .map((x) => '<div class="tile"><h1></h1>' + x + "</div>")
            .join("") +
          "</div>",
        "#8642aa",
      );
      let k = 0,
        t = setInterval(() => {
          k++;
          all("h1").forEach(
            (x, i) =>
              (x.textContent = Math.round(([12000, 5000, 7500][i] * k) / 100)),
          );
          if (k === 100) clearInterval(t);
        }, 20);
      break;
    }
    case 16: {
      show(
        '<h2>Drink water · 2 L</h2><div class="cup"><b>2 L remaining</b></div><div class="row" style="width:310px">' +
          btns(Array(8).fill("250 ml")) +
          "</div>",
        "#327adb",
      );
      css(
        ".cup{display:grid;place-items:center;width:158px;height:190px;border-radius:6px 6px 40px 40px;background:white;color:#102b5a;border:4px solid #084aa0}.row button{background:white;color:#103364;width:62px;padding:9px}.row .full{background:#7ae1ff}",
      );
      buttons("button", (i, b) => {
        const v = i + (all(".full").length === i + 1 ? 0 : 1);
        all("button").forEach((x, j) => x.classList.toggle("full", j < v));
        q(".cup").style.background =
          "linear-gradient(to top,#76dfff " + v * 12.5 + "%,white 0)";
        q("b").textContent = v * 12.5 + "% · " + (2 - v / 4) + " L left";
      });
      break;
    }
    case 17: {
      show(
        '<h1>Movie search</h1><form class="row"><input type="search" placeholder="Search movies"><button>Search</button></form><output></output><small>Up to 36 results · Historical IMDb ratings from <a href="https://github.com/vega/vega-datasets/blob/main/data/movies.json" target="_blank" rel="noopener">Vega Datasets</a></small><div class="cards"></div>',
        "#202443",
      );
      const films = [
        "Interstellar",
        "Inception",
        "The Dark Knight",
        "Arrival",
        "The Matrix",
        "Dune",
        "Titanic",
        "Avatar",
        "Spider-Man",
        "The Avengers",
        "The Batman",
        "Toy Story",
      ].map((trackName, i) => ({
        trackName,
        releaseDate: String(
          [
            2014, 2010, 2008, 2016, 1999, 2021, 1997, 2009, 2002, 2012, 2022,
            1995,
          ][i],
        ),
        contentAdvisoryRating: [
          "PG-13",
          "PG-13",
          "PG-13",
          "PG-13",
          "R",
          "PG-13",
          "PG-13",
          "PG-13",
          "PG-13",
          "PG-13",
          "PG-13",
          "G",
        ][i],
      }));
      for (const [
        trackName,
        releaseDate,
        rating,
        genre,
        director,
      ] of filmArchive) {
        const match = films.find(
          (x) => x.trackName === trackName && x.releaseDate === releaseDate,
        );
        const longDescription = [genre, director].filter(Boolean).join(" · ");
        if (match) Object.assign(match, { rating, longDescription });
        else films.push({ trackName, releaseDate, rating, longDescription });
      }
      function draw(data) {
        q(".cards").replaceChildren();
        for (let movie of data.slice(0, 36)) {
          let card = document.createElement("details");
          card.className = "tile";
          card.innerHTML =
            '<summary style="cursor:pointer"><b></b></summary><p></p>';
          card.querySelector("b").textContent = movie.trackName;
          if (movie.rating) {
            const r = document.createElement("div");
            r.textContent = "★ " + movie.rating + " / 10";
            r.style.color = "#ffcb68";
            card.firstChild.append(r);
          }
          card.querySelector("p").textContent = [
            movie.releaseDate?.slice(0, 4),
            movie.contentAdvisoryRating,
            movie.longDescription,
          ]
            .filter(Boolean)
            .join(" · ");
          if (movie.artworkUrl100) {
            let im = new Image();
            im.src = movie.artworkUrl100;
            im.alt = "";
            im.onerror = () => im.remove();
            card.firstChild.prepend(im);
          }
          q(".cards").append(card);
        }
      }
      let serial = 0;
      async function search() {
        let term = q("input").value.trim(),
          key = ++serial;
        const local = films.filter((m) =>
          String(m.trackName).toLowerCase().includes(term.toLowerCase()),
        );
        draw(local);
        q("output").textContent = "Searching Apple’s catalogue…";
        try {
          let { results } = await json(
            "https://itunes.apple.com/search?media=movie&entity=movie&limit=18&term=" +
              encodeURIComponent(term || "adventure"),
          );
          if (key !== serial) return;
          draw(
            results.length
              ? results.map((m) => ({
                  ...m,
                  rating: local.find(
                    (f) =>
                      f.trackName === m.trackName &&
                      f.releaseDate === m.releaseDate?.slice(0, 4),
                  )?.rating,
                }))
              : local,
          );
          q("output").textContent = results.length
            ? "Select a title for details"
            : local.length
              ? "Local matches"
              : "No matches";
        } catch {
          if (key === serial)
            q("output").textContent = local.length
              ? "Local catalogue · live search unavailable"
              : "No local match · live search unavailable";
        }
      }
      q("form").onsubmit = (e) => {
        e.preventDefault();
        search();
      };
      search();
      break;
    }
    case 18:
    case 26:
    case 35:
    case 38: {
      const mobile = id === 38;
      show(
        '<div class="slide"><h2></h2><div class="scene"></div></div><div class="row">' +
          btns(
            mobile
              ? ["Home", "Work", "Blog", "About"]
              : id === 26
                ? ["↑ Up", "↓ Down"]
                : ["← Prev", "Next →", ...(id === 35 ? ["Pause"] : [])],
          ) +
          "</div>",
        "#161a29",
      );
      css(
        ".slide{width:min(700px,100%);height:54dvh;position:relative;border-radius:12px;overflow:hidden;display:flex}.scene{flex:1}h2{position:absolute;bottom:0;left:0;padding:12px;background:#10111baa;color:white}.row{position:relative}button{padding:10px}.row .active{background:#047365}",
      );
      if (id === 26)
        css(
          "h2{position:static;display:grid;place-items:center;background:#ad404b;font-size:clamp(16px,3vw,30px);width:36%}",
        );
      if (mobile) css(".slide{width:300px}.row{gap:4px;font-size:14px}");
      let n = 0,
        paused = false;
      function change(i) {
        n = (i + 4) % 4;
        let k = (mobile ? 4 : 0) + n;
        photo(q(".scene"), k);
        q("h2").textContent = names[k];
        if (mobile)
          all("button").forEach((x, j) =>
            x.classList.toggle("active", j === n),
          );
        if (id === 18) {
          photo(root, k);
          root.style.boxShadow = "inset 0 0 0 100vmax #0009";
        }
        if (id === 26) {
          q("h2").style.background = [
            "#be3746",
            "#3169ae",
            "#047464",
            "#7835ab",
          ][n];
          q("h2").animate(
            [{ transform: "translateY(-100%)" }, { transform: "none" }],
            400,
          );
        }
        q(".scene").animate(
          [
            {
              opacity: 0.5,
              transform: id === 26 ? "translateY(100%)" : "scale(1.08)",
            },
            { opacity: 1, transform: "none" },
          ],
          450,
        );
      }
      change(0);
      buttons("button", (i, b) => {
        if (!mobile && i === 2)
          b.textContent = (paused = !paused) ? "Play" : "Pause";
        else change(mobile ? i : n + (i ? 1 : -1));
      });
      if (id === 35)
        setInterval(() => {
          if (!paused) change(n + 1);
        }, 3200);
      break;
    }
    case 19: {
      show(
        '<button>Dark mode</button><div class="dial"><i></i><i></i><i></i></div><h1></h1><p></p>',
      );
      css(
        ".dial{width:195px;height:195px;border-radius:50%;position:relative;border:2px solid;box-shadow:inset 0 0 0 9px #8882}.dial i{position:absolute;bottom:50%;width:4px;height:30%;left:49%;background:currentColor;transform-origin:bottom}.dial i+i{height:41%}.dial i:last-child{background:#ee4838;width:2px;height:46%}.dark{background:#101421;color:white}",
      );
      click(
        "button",
        (e) =>
          (e.target.textContent = root.classList.toggle("dark")
            ? "Light mode"
            : "Dark mode"),
      );
      function tick() {
        let d = new Date(),
          s = d.getSeconds(),
          m = d.getMinutes() + s / 60;
        all("i").forEach(
          (x, i) =>
            (x.style.transform =
              "rotate(" +
              [(d.getHours() + m / 60) * 30, m * 6, s * 6][i] +
              "deg)"),
        );
        q("h1").textContent = d.toLocaleTimeString();
        q("p").textContent = d.toDateString();
      }
      tick();
      setInterval(tick, 1000);
      break;
    }
    case 20:
      show(
        '<button style="position:relative;overflow:hidden;background:#a41392;padding:26px 55px">Click me</button>',
        "#101015",
      );
      click("button", (e) => {
        let dot = document.createElement("span");
        dot.style.cssText =
          "pointer-events:none;position:absolute;border-radius:50%;background:white;width:12px;height:12px;left:" +
          (e.offsetX - 6) +
          "px;top:" +
          (e.offsetY - 6) +
          "px";
        e.currentTarget.append(dot);
        dot.animate(
          [{ transform: "scale(0)" }, { transform: "scale(36)", opacity: 0 }],
          640,
        ).onfinish = () => dot.remove();
      });
      break;
    case 21: {
      show(
        '<p>Drag the photo or tap a destination.</p><div class="row">' +
          btns(Array(5).fill("")) +
          "</div>",
        "#467b9d",
      );
      css(
        "button{width:clamp(64px,15vw,124px);aspect-ratio:1;background:white;border:2px solid #192236;touch-action:none}button.over{outline:3px dashed gold}",
      );
      let moving = false;
      function move(b) {
        all("button").forEach((x) => (x.style.backgroundImage = ""));
        photo(b, 2);
      }
      move(q("button"));
      all("button").forEach((b, i) => {
        b.ariaLabel = "Slot " + (i + 1);
        b.onclick = () => move(b);
        b.onpointerdown = (e) => {
          moving = !!b.style.backgroundImage;
          if (moving) b.setPointerCapture(e.pointerId);
        };
        b.onpointermove = (e) => {
          if (moving) {
            const el = document.elementFromPoint(e.clientX, e.clientY);
            all("button").forEach((x) => x.classList.toggle("over", x === el));
          }
        };
        b.onpointerup = (e) => {
          const el = document.elementFromPoint(e.clientX, e.clientY);
          if (moving && el?.tagName === "BUTTON") move(el);
          moving = false;
          all("button").forEach((x) => x.classList.remove("over"));
        };
      });
      break;
    }
    case 22: {
      show(
        '<canvas width="900" height="550" style="width:min(900px,100%,103dvh);background:white;touch-action:none;cursor:crosshair"></canvas><div class="row"><button>−</button><output>8</output><button>+</button><input aria-label="Brush colour" type="color" style="height:43px;padding:2px"><button>Clear</button><a download="drawing.png">Save PNG</a></div>',
      );
      let c = q("canvas"),
        ctx = c.getContext("2d"),
        size = 8,
        down = false;
      function point(e) {
        let r = c.getBoundingClientRect();
        return [
          ((e.clientX - r.left) * 900) / r.width,
          ((e.clientY - r.top) * 550) / r.height,
        ];
      }
      c.onpointerdown = (e) => {
        down = true;
        c.setPointerCapture(e.pointerId);
        ctx.beginPath();
        ctx.moveTo(...point(e));
        ctx.lineCap = ctx.lineJoin = "round";
        ctx.lineWidth = size;
        ctx.strokeStyle = q("input").value;
        c.onpointermove(e);
      };
      c.onpointermove = (e) => {
        if (down) {
          ctx.lineTo(...point(e));
          ctx.stroke();
        }
      };
      c.onpointerup = c.onpointercancel = () => (down = false);
      buttons("button", (i) => {
        if (i === 2) ctx.clearRect(0, 0, 900, 550);
        else
          q("output").textContent = size = Math.max(
            2,
            Math.min(60, size + (i ? 2 : -2)),
          );
      });
      click("#demo a", (e) => (e.target.href = c.toDataURL()));
      break;
    }
    case 23:
      show(
        '<div class="loader" role="status" aria-label="Loading"></div>',
        "#243954",
      );
      css(
        '.loader{position:relative;width:96px;height:96px}.loader:after,.loader:before{content:"";position:absolute;inset:0;border:48px solid transparent;border-bottom-color:white;animation:spin 1.6s infinite}.loader:after{animation-delay:-.4s;rotate:90deg}@keyframes spin{0%,25%{transform:rotate(0deg)}50%,75%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}',
      );
      break;
    case 24:
      show(sheet('<div style="height:180px"></div><h2></h2><p></p><b></b>'));
      css(
        ".sheet>*{min-height:25px;border-radius:6px;animation:pulse .7s alternate infinite}@keyframes pulse{from{background-color:#eee}to{background-color:#b7bdc8}}.ready>*{animation:none}",
      );
      setTimeout(() => {
        q(".sheet").classList.add("ready");
        photo(q(".sheet div"), 7);
        q("h2").textContent = "Looking up";
        q("p").textContent = "A quiet look at the city from a different angle.";
        q("b").textContent = "Soyab Ansari";
      }, 2100);
      break;
    case 27:
      show(
        '<button>Show notification</button><div class="col" role="status" style="position:absolute;bottom:8px;right:8px;pointer-events:none"></div>',
        "#64389d",
      );
      {
        let n = 0;
        click("button", () => {
          const d = document.createElement("div");
          d.className = "sheet pop";
          d.textContent = "Notification " + ++n;
          d.style.color = ["#be3629", "#197745", "#6948b4"][n % 3];
          q(".col").append(d);
          setTimeout(() => d.remove(), 3000);
        });
      }
      break;
    case 28: {
      show(
        '<h2>GitHub profiles</h2><form class="row"><input required maxlength="39" pattern="[A-Za-z0-9\\-]+" placeholder="GitHub username" value="Aamirsoyab"><button>Search</button></form><output></output>',
        "#282253",
      );
      q("form").onsubmit = async (e) => {
        e.preventDefault();
        const user = q("input").value.trim(),
          url = "https://api.github.com/users/" + encodeURIComponent(user),
          out = q("output");
        out.textContent = "Searching…";
        q("button").disabled = true;
        try {
          const d = await json(url);
          out.innerHTML =
            '<div class="sheet"><strong></strong><p></p><a target="_blank" rel="noopener">View on GitHub →</a><div class="col"></div></div>';
          out.querySelector("strong").textContent = d.name || d.login;
          out.querySelector("p").textContent =
            d.public_repos +
            " public repos · " +
            d.followers +
            " followers · " +
            d.following +
            " following";
          out.querySelector("a").href = d.html_url;
          for (const repo of await json(
            url + "/repos?sort=updated&per_page=5",
          ).catch(() => [])) {
            const link = document.createElement("a");
            link.textContent = repo.name;
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener";
            out.querySelector(".col").append(link);
          }
        } catch {
          out.textContent = "Profile unavailable. ";
          const a = document.createElement("a");
          a.href = "https://github.com/" + encodeURIComponent(user);
          a.target = "_blank";
          a.textContent = "Check on GitHub ↗";
          out.append(a);
        } finally {
          q("button").disabled = false;
        }
      };
      break;
    }
    case 29: {
      show(
        '<h2>Double tap to like</h2><output>0 likes</output><button aria-label="Photo" style="width:320px;height:55dvh;position:relative;touch-action:manipulation"></button>',
      );
      let time = 0,
        n = 0;
      photo(q("button"), 3);
      click("button", (e) => {
        const now = Date.now();
        if (now - time < 420 || e.detail === 0) {
          time = 0;
          q("output").textContent = ++n + " likes";
          let heart = document.createElement("b");
          heart.textContent = "♥";
          heart.style.cssText =
            "color:#ff174b;font-size:44px;position:absolute;pointer-events:none;left:" +
            (e.offsetX - 15) +
            "px;top:" +
            (e.offsetY - 22) +
            "px";
          e.currentTarget.append(heart);
          heart.animate(
            [{ transform: "scale(.3)" }, { transform: "scale(3)", opacity: 0 }],
            800,
          ).onfinish = () => heart.remove();
        } else time = now;
      });
      break;
    }
    case 30: {
      show(
        '<h1 style="min-height:80px"></h1><label>Speed <input type="range" min="1" max="10" value="2"></label><input aria-label="Text" value="We love programming!">',
        "#efa085",
        "#251827",
      );
      let n = 0;
      function type() {
        const str = all("input")[1].value;
        q("h1").textContent = str.slice(0, n++);
        if (n > str.length + 2) n = 0;
        setTimeout(type, 380 / q("input").value);
      }
      type();
      break;
    }
    case 31: {
      show(
        sheet(
          '<h2>Password generator</h2><output style="font:18px monospace">Choose settings</output><label>Length <input type="number" min="4" max="64" value="16"></label>' +
            ["Uppercase", "Lowercase", "Numbers", "Symbols"]
              .map(
                (x) =>
                  '<label><input type="checkbox" checked>' + x + "</label>",
              )
              .join("") +
            '<div class="row">' +
            btns(["Generate", "Copy"]) +
            "</div><p></p>",
        ),
        "#262870",
      );
      let result = "";
      const pick = (k) => {
        let a = new Uint32Array(1);
        do crypto.getRandomValues(a);
        while (a[0] >= 4294967296 - (4294967296 % k));
        return a[0] % k;
      };
      buttons("button", async (i) => {
        if (i) {
          if (!result) return;
          try {
            await navigator.clipboard.writeText(result);
            q("p").textContent = "Copied";
          } catch {
            getSelection().selectAllChildren(q("output"));
            q("p").textContent = "Selected. Use Copy.";
          }
          return;
        }
        let groups = [
            "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
            "abcdefghijklmnopqrstuvwxyz",
            "0123456789",
            "!@#$%&*?+-_",
          ].filter((x, j) => all("input")[j + 1].checked),
          length = +q("input").value;
        if (!groups.length || !q("input").checkValidity() || length < 4) {
          result = "";
          q("output").textContent = "Select a group and a length from 4 to 64";
          return;
        }
        const pool = groups.join(""),
          a = groups.map((g) => g[pick(g.length)]);
        while (a.length < length) a.push(pool[pick(pool.length)]);
        for (let k = a.length - 1; k; k--) {
          let j = pick(k + 1);
          [a[k], a[j]] = [a[j], a[k]];
        }
        q("output").textContent = result = a.join("");
        q("p").textContent = "";
      });
      break;
    }
    case 32: {
      show(
        sheet(
          "<h2>Pick two priorities</h2>" +
            ["Good", "Cheap", "Fast"]
              .map((x) => '<label><input type="checkbox">' + x + "</label>")
              .join(""),
        ),
      );
      css(
        'input{appearance:none;border-radius:30px!important;background:#ddd;position:relative;min-width:54px}input:before{content:"";position:absolute;top:2px;left:3px;width:18px;height:18px;background:white;border-radius:50%;transition:.3s}input:checked{background:#7952ce}input:checked:before{left:31px}',
      );
      let a = [];
      all("input").forEach(
        (x) =>
          (x.onchange = () => {
            a = a.filter((y) => y !== x);
            if (x.checked) a.push(x);
            if (a.length > 2) a.shift().checked = false;
          }),
      );
      break;
    }
    case 33:
    case 49: {
      const notes = id === 33,
        items = read(id);
      show(
        "<h1>" +
          (notes ? "Notes" : "Tasks") +
          "</h1>" +
          (notes
            ? '<button id="add">+ Add note</button>'
            : '<form class="row"><input required maxlength="200" placeholder="Add a task"><button>Add</button></form>') +
          '<div class="col wide" style="align-items:center"></div><p class="muted">Saved in this browser</p>',
        notes ? "#73d6df" : "#e9e1f7",
        "#20213c",
      );
      function paint() {
        const box = q(".col");
        box.replaceChildren();
        items.forEach((item, i) => {
          let line = document.createElement("div");
          line.className = "sheet";
          line.innerHTML =
            (notes
              ? '<textarea rows="5" placeholder="Write a note"></textarea><p hidden style="white-space:pre-wrap;overflow-wrap:anywhere"></p><button>Preview</button>'
              : '<label><input type="checkbox"><span style="overflow-wrap:anywhere"></span></label>') +
            '<button class="delete">Delete</button>';
          if (notes) {
            const a = line.querySelector("textarea"),
              b = line.querySelector("p");
            a.value = item.text;
            a.oninput = () => {
              item.text = a.value;
              save(id, items);
            };
            line.querySelector("button").onclick = (e) => {
              a.hidden = !a.hidden;
              b.hidden = !a.hidden;
              b.textContent = item.text;
              e.target.textContent = a.hidden ? "Edit" : "Preview";
            };
          } else {
            const c = line.querySelector("input"),
              s = line.querySelector("span");
            c.checked = item.done;
            s.textContent = item.text;
            s.style.textDecoration = item.done ? "line-through" : "none";
            c.onchange = () => {
              item.done = c.checked;
              save(id, items);
              s.style.textDecoration = item.done ? "line-through" : "none";
            };
          }
          line.querySelector(".delete").onclick = () => {
            items.splice(i, 1);
            save(id, items);
            paint();
          };
          box.append(line);
        });
      }
      function add(text) {
        items.unshift({ text, done: false });
        save(id, items);
        paint();
      }
      if (notes)
        click("#add", () => {
          add("");
          q("textarea").focus();
        });
      else
        q("form").onsubmit = (e) => {
          e.preventDefault();
          if (q("input").value.trim()) add(q("input").value.trim());
          q("input").value = "";
        };
      paint();
      break;
    }
    case 34: {
      show("<h1></h1><b></b><button>Replay</button>");
      let timer;
      function replay() {
        clearInterval(timer);
        q("button").hidden = true;
        let n = 3;
        function tick() {
          q("h1").textContent = n >= 0 ? n : "Go!";
          q("b").textContent = n >= 0 ? "Get ready" : "";
          q("h1").animate(
            [
              { transform: "rotate(80deg)", opacity: 0 },
              { transform: "none", opacity: 1 },
            ],
            390,
          );
          if (n-- < 0) {
            clearInterval(timer);
            q("button").hidden = false;
          }
        }
        tick();
        timer = setInterval(tick, 850);
      }
      click("button", replay);
      replay();
      break;
    }
    case 36: {
      show(
        '<div class="board">' + list(400, () => "<i></i>") + "</div>",
        "#101114",
      );
      css(
        ".board{width:min(400px,90vw,80dvh);display:grid;grid-template-columns:repeat(20,1fr);gap:3px;touch-action:none}.board i{aspect-ratio:1;background:#24262a}",
      );
      q(".board").onpointermove = (e) => {
        const el = document.elementFromPoint(e.clientX, e.clientY);
        if (el?.tagName === "I")
          el.animate(
            [
              { background: "hsl(" + rand(360) + " 92% 60%)" },
              { background: "#24262a" },
            ],
            1200,
          );
      };
      break;
    }
    case 37: {
      root.addEventListener(
        "error",
        (e) => {
          if (e.target.tagName === "IMG") e.target.hidden = true;
        },
        true,
      );
      show(
        '<h1>Pokédex</h1><input type="search" placeholder="Name, number or type"><div class="cards"></div><a target="_blank" href="https://pokeapi.co/">PokéAPI artwork ↗</a>',
        "#e6eed1",
        "#203126",
      );
      q("input").oninput = () => {
        q(".cards").innerHTML =
          species
            .map(([name, types], i) => {
              let num = String(i + 1).padStart(3, "0");
              return (name + " " + types.join(" ") + " " + num)
                .toLowerCase()
                .includes(q("input").value.toLowerCase())
                ? '<div class="tile" style="background:hsl(' +
                    types[0].charCodeAt(0) * 33 +
                    ' 65% 86%)"><img loading="lazy" style="object-fit:contain;height:96px" alt="' +
                    name +
                    '" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' +
                    (i + 1) +
                    '.png"><p>#' +
                    num +
                    "</p><b>" +
                    name +
                    "</b><p>" +
                    types.join(" / ") +
                    "</p></div>"
                : "";
            })
            .join("") || "No matches";
      };
      q("input").oninput();
      break;
    }
    case 40:
      show(
        '<button>Magic</button><div class="tiles">' +
          list(16, () => "<i></i>") +
          "</div>",
      );
      css(
        ".tiles{display:grid;grid-template-columns:repeat(4,1fr);width:min(65dvh,75vw);aspect-ratio:1;animation:drift 4s ease-in-out infinite alternate}.tiles i{background-size:400% 400%;transition:.7s;box-shadow:4px 4px #f4be26}.apart i{transform:translate(var(--x),var(--y)) rotate(360deg)}@keyframes drift{to{filter:hue-rotate(65deg)}}",
      );
      all("i").forEach((x, i) => {
        photo(x, 2);
        x.style.backgroundPosition =
          ((i % 4) * 100) / 3 + "% " + (Math.floor(i / 4) * 100) / 3 + "%";
        x.style.setProperty("--x", ((i % 4) - 1.5) * 18 + "%");
        x.style.setProperty("--y", (Math.floor(i / 4) - 1.5) * 18 + "%");
      });
      click("button", () => q(".tiles").classList.toggle("apart"));
      break;
    case 42: {
      show(
        sheet(
          '<h2>Live user filter</h2><input type="search" placeholder="Search names or cities"><output></output><div class="col"></div>',
        ),
      );
      let users = [
        "Anika, Dhaka",
        "Sami, Sylhet",
        "Rafi, Khulna",
        "Mina, Chattogram",
        "Sam, London",
        "Nila, Rajshahi",
        "Asha, Barishal",
      ];
      function render() {
        let rows = users.filter((x) =>
          x.toLowerCase().includes(q("input").value.toLowerCase()),
        );
        q(".col").replaceChildren();
        for (let u of rows) {
          const p = document.createElement("p");
          p.textContent = u;
          q(".col").append(p);
        }
        q("output").textContent =
          rows.length +
          " matches" +
          (users.length === 7 ? " · Sample profiles" : "");
      }
      q("input").oninput = render;
      render();
      json("https://randomuser.me/api/?results=50&inc=name,location")
        .then((d) => {
          users = d.results.map(
            (p) =>
              p.name.first +
              " " +
              p.name.last +
              " · " +
              p.location.city +
              ", " +
              p.location.country,
          );
          render();
        })
        .catch(() => {});
      break;
    }
    case 43: {
      show(
        sheet(
          '<h2>How was your experience?</h2><div class="row">' +
            btns(["Unhappy", "Neutral", "Satisfied"]) +
            '</div><button id="send">Send review</button>',
        ),
      );
      let rating;
      buttons(".row button", (i, b) => {
        rating = b.textContent;
        all(".row button").forEach(
          (x) => (x.style.background = x === b ? "#157253" : "#595b70"),
        );
        q("#send").disabled = false;
      });
      q("#send").disabled = true;
      click("#send", () =>
        show(
          sheet(
            "<h2>Thank you!</h2><p>Your feedback · " +
              rating +
              "</p><p>Demo only. No data sent.</p>",
          ),
        ),
      );
      break;
    }
    case 44:
      show(
        '<h2>Custom range slider</h2><div style="width:min(310px,90%);margin-top:44px;position:relative"><output class="sheet" style="position:absolute;bottom:32px;padding:5px;text-align:center;width:54px;transform:translateX(-50%)"></output><input class="wide" style="margin:0;padding:0;accent-color:#9349b0" type="range" min="0" max="100" value="50"></div>',
      );
      q("input").oninput = () => {
        let n = +q("input").value;
        q("output").textContent = n;
        q("output").style.left = "calc(" + n + "% + " + (8 - 0.16 * n) + "px)";
      };
      q("input").oninput();
      break;
    case 46: {
      const quiz = [
        [
          "Which language runs natively in a browser?",
          "JavaScript",
          "C",
          "Java",
          "Python",
        ],
        [
          "What does CSS stand for?",
          "Cascading Style Sheets",
          "Computer Style Settings",
          "Central Sheet System",
          "Creative Style System",
        ],
        [
          "What does HTML stand for?",
          "HyperText Markup Language",
          "Hyper Tool Marking Language",
          "Home Text Machine Language",
          "Hyperlinks Text Media Library",
        ],
        ["When was JavaScript first released?", "1995", "1998", "1994", "2000"],
      ];
      let n = 0,
        score = 0;
      function draw() {
        if (n === quiz.length) {
          show(
            sheet(
              "<h2>Score · " + score + " / 4</h2><button>Play again</button>",
            ),
          );
          click("button", () => {
            n = score = 0;
            draw();
          });
          return;
        }
        let [question, ...opts] = quiz[n],
          right = opts[0];
        opts.push(...opts.splice(0, (n + 1) % 4));
        show(
          sheet(
            "<p>Question " +
              (n + 1) +
              " / 4</p><h2>" +
              question +
              "</h2>" +
              opts
                .map(
                  (x) =>
                    '<label><input type="radio" name="answer" value="' +
                    x +
                    '">' +
                    x +
                    "</label>",
                )
                .join("") +
              "<button disabled>Submit</button>",
          ),
        );
        all("input").forEach(
          (x) => (x.onchange = () => (q("button").disabled = false)),
        );
        click("button", () => {
          if (q(":checked").value === right) score++;
          n++;
          draw();
        });
      }
      draw();
      break;
    }
    case 47: {
      const quotes = [
        [
          "Amina",
          "I could browse the entire collection without losing my place.",
        ],
        ["Alex", "The drawing tool worked with my finger on a small screen."],
        ["Rafi", "I liked using arrow keys to move between projects."],
      ];
      show(
        sheet(
          '<small>Sample testimonials</small><progress max="60"></progress><h2></h2><p></p><div class="row">' +
            btns(["Previous", "Pause", "Next"]) +
            "</div>",
        ),
        "#3768cc",
      );
      let n = 0,
        t = 0,
        paused = false;
      function draw() {
        q("h2").textContent = quotes[n][1];
        q("p").textContent = quotes[n][0];
        q("progress").value = t = 0;
      }
      draw();
      buttons("button", (i, b) => {
        if (i === 1) b.textContent = (paused = !paused) ? "Resume" : "Pause";
        else {
          n = (n + i + 2) % 3;
          draw();
        }
      });
      setInterval(() => {
        if (paused) return;
        q("progress").value = ++t;
        if (t === 60) {
          n = (n + 1) % 3;
          draw();
        }
      }, 100);
      break;
    }
    case 48: {
      show(
        '<h2>Random image feed</h2><button>Shuffle</button><div class="cards"></div>',
      );
      const refresh = () => {
        q(".cards").innerHTML = list(16, () => '<img alt="Random photograph">');
        let prev = -1;
        all("img").forEach((x) => {
          prev = (prev + 1 + rand(7)) % 8;
          x.src = photos[prev];
        });
      };
      click("button", refresh);
      refresh();
      break;
    }
    case 50: {
      show("<h1>Catch the insect</h1><button>Play game</button>", "#475dd2");
      click("button", () => {
        show(
          '<h2>Choose an insect</h2><div class="row">' +
            btns(["🪰 Fly", "🪳 Roach", "🕷 Spider", "🦟 Mosquito"]) +
            "</div>",
        );
        buttons("button", (i, b) => {
          const icon = b.textContent.split(" ")[0];
          let score = 0,
            start = Date.now();
          show(
            '<div class="row"><output></output><b>Score 0</b><button>Restart</button></div><div class="field"></div>',
          );
          css(
            ".field{position:relative;height:calc(var(--height,100dvh) - 115px);width:100%;overflow:hidden}.field button{position:absolute;font-size:34px;background:none;width:56px;padding:0;height:56px;touch-action:manipulation}",
          );
          click("button", () => location.reload());
          function tick() {
            let s = Math.floor((Date.now() - start) / 1000);
            q("output").textContent =
              pad(Math.floor(s / 60)) + ":" + pad(s % 60);
          }
          tick();
          setInterval(tick, 500);
          function spawn() {
            const f = q(".field"),
              x = document.createElement("button");
            x.textContent = icon;
            x.ariaLabel = "Catch";
            x.style.left = rand(Math.max(1, f.clientWidth - 56)) + "px";
            x.style.top = rand(Math.max(1, f.clientHeight - 56)) + "px";
            x.className = "pop";
            x.onclick = () => {
              x.remove();
              q("b").textContent = "Score " + ++score;
              spawn();
              if (f.children.length < 45) spawn();
            };
            f.append(x);
          }
          spawn();
        });
      });
      break;
    }
    default:
      show('<a href="./#javascript">Browse projects</a>');
  }
}
function start() {
  const script =
    id === 17
      ? "films"
      : id === 9
        ? "sounds"
        : id === 37
          ? "species"
          : [
                1, 3, 5, 7, 18, 21, 24, 25, 26, 29, 35, 38, 39, 40, 45, 48,
              ].includes(id)
            ? "photos"
            : "";
  if (!script) return run();
  const js = document.createElement("script");
  js.src = script + ".js";
  js.onload = run;
  js.onerror = () =>
    show(
      '<p>Could not load media.</p><button onclick="location.reload()">Retry</button>',
    );
  document.head.append(js);
}
start();

if (self !== top) {
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") parent.postMessage("close-mini-project", "*");
  });
}
