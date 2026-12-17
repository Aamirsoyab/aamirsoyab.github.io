const miniProjects = [
  [
    "Expanding Cards",
    "Motion",
    "Select a narrow photo panel to expand it and reveal its caption.",
  ],
  [
    "Progress Steps",
    "Interface",
    "Move through a sequence while a progress line tracks the current step.",
  ],
  [
    "Rotating Navigation",
    "Motion",
    "Rotate the article to uncover a menu tucked behind the page.",
  ],
  [
    "Hidden Search Widget",
    "Interface",
    "Expand a search icon into a focused text field.",
  ],
  [
    "Blurry Loading",
    "Motion",
    "Watch a blurred photograph sharpen as the loading percentage climbs.",
  ],
  [
    "Scroll Animation",
    "Motion",
    "Slide alternating sections into view as the page scrolls.",
  ],
  [
    "Split Landing Page",
    "Interface",
    "Hover over either console to give it more space in a split layout.",
  ],
  [
    "Form Wave Animation",
    "Forms",
    "Focus a field to lift its label one letter at a time.",
  ],
  [
    "Sound Board",
    "Media",
    "Play six sound clips from a single panel of buttons.",
  ],
  ["Dad Jokes", "APIs", "Fetch a new joke without refreshing the page."],
  [
    "Event KeyCodes",
    "Tools",
    "Inspect the key, code and numeric value of a keyboard event.",
  ],
  [
    "FAQ Collapse",
    "Interface",
    "Expand individual answers in a compact question list.",
  ],
  [
    "Random Choice Picker",
    "Tools",
    "Turn comma-separated choices into tags and pick one at random.",
  ],
  [
    "Animated Navigation",
    "Motion",
    "Fold a row of navigation links into a compact toggle.",
  ],
  [
    "Incrementing Counter",
    "Motion",
    "Count up to three different social milestones.",
  ],
  [
    "Drink Water",
    "Tools",
    "Track water intake in small portions and see how much remains.",
  ],
  [
    "Movie App",
    "APIs",
    "Browse movie cards, compare ratings and search the film catalogue.",
  ],
  [
    "Background Slider",
    "Media",
    "Change the central slide and the full-page backdrop together.",
  ],
  [
    "Theme Clock",
    "Tools",
    "Read an analogue and digital clock with a light or dark theme.",
  ],
  [
    "Button Ripple Effect",
    "Motion",
    "Start a ripple at the exact point where the button was pressed.",
  ],
  [
    "Drag N Drop",
    "Interface",
    "Move a photo tile between drop targets using drag events.",
  ],
  [
    "Drawing App",
    "Tools",
    "Draw on a canvas with adjustable brush width and colour.",
  ],
  [
    "Kinetic CSS Loader",
    "Motion",
    "Combine rotating triangles into a continuous loading indicator.",
  ],
  [
    "Content Placeholder",
    "Motion",
    "Replace a skeleton layout with article content when loading finishes.",
  ],
  [
    "Sticky Navbar",
    "Interface",
    "Change the appearance of a fixed navigation bar as the reader scrolls.",
  ],
  [
    "Double Vertical Slider",
    "Media",
    "Move a caption and its photograph in opposite directions.",
  ],
  [
    "Toast Notification",
    "Interface",
    "Stack short notifications that disappear after a delay.",
  ],
  [
    "Github Profiles",
    "APIs",
    "Find a GitHub profile and explore its public repositories.",
  ],
  [
    "Double Heart Click",
    "Motion",
    "Double-click an image to animate a heart and update the like count.",
  ],
  [
    "Auto Text Effect",
    "Motion",
    "Change the speed of a sentence that types itself.",
  ],
  [
    "Password Generator",
    "Tools",
    "Choose a length and character groups to generate a random string.",
  ],
  [
    "Good Cheap Fast Checkboxes",
    "Forms",
    "Choose two priorities and watch the third switch off.",
  ],
  [
    "Notes App",
    "Tools",
    "Create, edit and delete notes stored in the browser.",
  ],
  [
    "Animated Countdown",
    "Motion",
    "Animate a countdown, reveal the finish screen and replay it.",
  ],
  [
    "Image Carousel",
    "Media",
    "Move between photos manually or let the carousel advance.",
  ],
  [
    "Hoverboard",
    "Motion",
    "Light up individual squares with a trail of colour under the pointer.",
  ],
  [
    "Pokedex",
    "APIs",
    "Build a colour-coded catalogue of creatures from PokéAPI data.",
  ],
  [
    "Mobile Tab Navigation",
    "Interface",
    "Use a bottom navigation bar to switch between mobile photo panels.",
  ],
  [
    "Password Strength Background",
    "Forms",
    "Reduce background blur as the password grows longer. A visual exercise only.",
  ],
  [
    "3D Background Boxes",
    "Motion",
    "Split a moving image into tiles and bring the pieces back together.",
  ],
  [
    "Verify Account UI",
    "Forms",
    "Advance between six fields as each verification digit is entered.",
  ],
  [
    "Live User Filter",
    "APIs",
    "Narrow a list of sample profiles by typing a name or location.",
  ],
  [
    "Feedback UI Design",
    "Forms",
    "Choose a satisfaction rating and review the selected response.",
  ],
  [
    "Custom Range Slider",
    "Forms",
    "Keep a value label lined up with the thumb of a range slider.",
  ],
  [
    "Netflix Navigation",
    "Interface",
    "Reveal a layered side menu inspired by Netflix navigation.",
  ],
  [
    "Quiz App",
    "Tools",
    "Answer multiple-choice questions and review the final score.",
  ],
  [
    "Testimonial Box Switcher",
    "Motion",
    "Cycle through testimonials with a timed progress indicator.",
  ],
  [
    "Random Image Feed",
    "APIs",
    "Populate a responsive photo grid with randomly selected images.",
  ],
  [
    "Todo List",
    "Tools",
    "Add tasks, mark them complete and save the list between visits.",
  ],
  [
    "Insect Catch Game",
    "Games",
    "Pick an insect and race the clock as more targets appear.",
  ],
];
if (document.querySelector("#miniGrid")) {
  const miniGrid = $("#miniGrid"),
    miniQuery = $("#findMini"),
    miniKind = $("#kind");
  const projectLabel = (i) => "Project " + String(i + 1).padStart(2, "0");
  const preview = (i) =>
    '<span class="miniShot" role="img" aria-label="' +
    miniProjects[i][0] +
    ' preview" style="background-position:' +
    (i % 5) * 25 +
    "% " +
    (Math.floor(i / 5) * 100) / 9 +
    '%"></span>';
  let selection = [],
    currentProject = 0;
  for (const category of [...new Set(miniProjects.map((x) => x[1]))].sort())
    miniKind.add(new Option(category, category));
  function filterMini() {
    const q = miniQuery.value.trim().toLowerCase();
    selection = miniProjects
      .map((_, i) => i)
      .filter((i) => {
        const [title, type] = miniProjects[i];
        return (
          (miniKind.value === "All" || miniKind.value === type) &&
          [title, type, projectLabel(i), "Project " + (i + 1)]
            .join(" ")
            .toLowerCase()
            .includes(q)
        );
      });
    $("#total").textContent = selection.length + " of 50";
    miniGrid.innerHTML =
      selection
        .map(
          (i) =>
            '<button class="miniCard" data-project="' +
            i +
            '">' +
            preview(i) +
            '<span class="miniMeta">' +
            projectLabel(i) +
            " · " +
            miniProjects[i][1] +
            "</span><strong>" +
            miniProjects[i][0] +
            "</strong></button>",
        )
        .join("") ||
      '<div><p>No projects match these filters.</p><button id="restore" class="line">Clear filters</button></div>';
  }
  function launchProject(i) {
    currentProject = i;
    const [name, type, description] = miniProjects[i];
    const url = "project.html?id=" + String(i + 1).padStart(2, "0");
    openView(
      '<div class="runner"><div class="runHead"><span>' +
        projectLabel(i) +
        '</span><h2 id="title">' +
        name +
        '</h2></div><iframe allow="clipboard-write" src="' +
        url +
        '" title="' +
        name +
        '"></iframe><div class="runControls">' +
        (selection.length > 1
          ? '<button id="goPrev">← Previous</button><button id="goNext">Next →</button>'
          : "") +
        '<button id="again" aria-label="Restart project">Restart</button><a href="' +
        url +
        '" target="_blank" rel="noopener">Open tab →</a></div><p>' +
        description +
        "</p></div>",
    );
    on("#again", () => launchProject(i));
    const frame = $(".runner iframe");
    frame.onload = () => {
      frame.contentDocument?.addEventListener("keydown", (e) => {
        if (e.key === "Escape") modal.close();
      });
      if (i === 10) frame.focus();
    };
    if (selection.length > 1) {
      on("#goNext", () => stepMini(1));
      on("#goPrev", () => stepMini(-1));
    }
  }
  function stepMini(d) {
    launchProject(
      selection[
        (selection.indexOf(currentProject) + d + selection.length) %
          selection.length
      ],
    );
  }
  modal.addEventListener("keydown", (e) => {
    if (!$("#goNext")) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      stepMini(e.key === "ArrowLeft" ? -1 : 1);
    }
  });
  miniGrid.onclick = (e) => {
    const card = e.target.closest(".miniCard");
    if (card) launchProject(Number(card.dataset.project));
    if (e.target.id === "restore") {
      miniQuery.value = "";
      miniKind.value = "All";
      filterMini();
      miniQuery.focus();
    }
  };
  miniQuery.oninput = miniKind.onchange = filterMini;
  filterMini();
}

if (document.querySelector("#miniGrid")) {
  window.addEventListener("message", (event) => {
    if (event.data === "close-mini-project" && event.source === document.querySelector(".runner iframe")?.contentWindow) modal.close();
  });
}
