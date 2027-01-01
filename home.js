/* ============================================================
   EDIT THIS PART. All the words on the home page come from here.
   ============================================================ */
const PAGE = {
  email: "sagilweb@gmail.com",
  github: "https://github.com/SurgeWindAndFire",

  headline: "Get booked while you're busy working.",
  intro: "I build simple websites with online booking for mobile detailers and other one-person businesses in the Houston area.",

  // Each service gets its own section. Copy the { ... } block to add another one.
  services: [
    {
      title: "One price to get started",
      price: "$300",
      terms: "Half before I start, half when your site goes live. If your job needs more than this, I'll tell you the price before any work begins.",
      includes: [
        ["A one-page website", "Your services, prices, photos, service area and contact details."],
        ["Online booking", "Customers pick a service and an open time, day or night."],
        ["Made for phones", "Easy to read and tap, because that's how most people will find you."],
        ["Two rounds of changes", "You look it over and tell me what to fix before it goes live."],
        ["Your own web address", "Registered in your name and paid by you, usually around $12 a year."],
        ["Updates, if you want them", "$50 a month for changes and upkeep. This is optional."]
      ]
    }
  ],

  steps: [
    ["Tell me about your business", "Send me your services, prices, hours and a few photos of your work."],
    ["Try your site first", "I send you a preview link so you can test it on your own phone and ask for changes."],
    ["Start taking bookings", "Once you approve it, I put it online and show you how to manage your bookings."]
  ],

  // quote: the client's own words, used with their permission. Leave it "" to show nothing.
  work: [
    {
      name: "Estela Kelley",
      link: "https://estelakelley.com/",
      image: "images/estela-kelley.jpg",
      alt: "Estela Kelley's home page, with a banner for the Online Business Woman Academy",
      about: "A client's website for her podcast, journals and business resources.",
      quote: "",
      quoteBy: "Estela Kelley"
    },
    {
      name: "Resenity",
      link: "https://resenity-web.vercel.app/",
      image: "images/resenity.jpg",
      alt: "Resenity's home page, with the headline Know Your Match Outcomes Before You Even Play",
      about: "My own project. It uses player data from Riot Games to predict who will win a League of Legends match.",
      quote: "",
      quoteBy: ""
    }
  ],

  about: [
    "I'm Ethan Perez. I have a computer science degree from Texas State University, and I live in the Houston area. Sagil is just me, so the person you talk to is the person who builds your site.",
    "Sagil is new, and the detailing site on this page is a sample I made, not a client's. Try it and judge the work for yourself."
  ]
};

/* ============================================================
   LAYOUT. Turns the words above into the page.
   PAGE is written straight into the HTML, so never put text from
   visitors or other websites in it.
   ============================================================ */
const mailto = `mailto:${PAGE.email}?subject=Website%20for%20my%20business`;

const service = s => `
  <section>
    <div class="wrap offer">
      <div>
        <h2>${s.title}</h2>
        <p class="price">${s.price}</p>
        <p class="sub">${s.terms}</p>
      </div>
      <ul class="gets">
        ${s.includes.map(([name, text]) => `<li><b>${name}</b><span>${text}</span></li>`).join("")}
      </ul>
    </div>
  </section>`;

const project = w => `
  <article>
    <a href="${w.link}"><img src="${w.image}" alt="${w.alt}" width="1280" height="800" loading="lazy"></a>
    <h3><a href="${w.link}">${w.name}</a></h3>
    <p>${w.about}</p>
    ${w.quote ? `<blockquote>"${w.quote}"<cite>${w.quoteBy}</cite></blockquote>` : ""}
  </article>`;

document.body.insertAdjacentHTML("afterbegin", `
<div class="top">
  <header class="wrap">
    <span class="logo">
      <svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#443795"/><path d="M27 9C15 9 10 14 13 19s14 3 14 8-6 6-14 4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>
      Sagil
    </span>
    <a href="#contact">Contact</a>
  </header>

  <div class="wrap hero">
    <div>
      <h1>${PAGE.headline}</h1>
      <p>${PAGE.intro}</p>
      <div class="actions">
        <a class="btn main" href="${mailto}">Email me</a>
        <a class="btn" href="demo/index.html">Try a sample site</a>
      </div>
    </div>
    <figure>
      <div class="phone"><iframe id="demo" title="Sample booking site for a mobile detailer" loading="lazy"></iframe></div>
      <figcaption>A working sample. Try booking a time.</figcaption>
    </figure>
  </div>
</div>

<main>
  ${PAGE.services.map(service).join("")}

  <section class="how">
    <div class="wrap">
      <h2>How it works</h2>
      <ol class="steps">
        ${PAGE.steps.map(([name, text]) => `<li><h3>${name}</h3><p>${text}</p></li>`).join("")}
      </ol>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Websites I've worked on</h2>
      <div class="work">${PAGE.work.map(project).join("")}</div>
    </div>
  </section>

  <section class="how">
    <div class="wrap">
      <div class="who">
        <h2>Who you'll work with</h2>
        ${PAGE.about.map(text => `<p>${text}</p>`).join("")}
      </div>
    </div>
  </section>

  <section class="contact" id="contact">
    <div class="wrap">
      <h2>Want to see one for your business?</h2>
      <p>Tell me what you do and how customers book you now. I'll reply with what I'd build and what it would cost.</p>
      <a class="mail" href="${mailto}">${PAGE.email}</a>
    </div>
  </section>
</main>

<footer><div class="wrap">
  <span>Sagil, Houston, Texas</span>
  <a href="${PAGE.github}">GitHub</a>
</div></footer>`);

// Only load the demo where the phone frame is shown.
const frame = document.getElementById("demo");
const wide = matchMedia("(min-width: 861px)");
const load = () => { if (wide.matches && !frame.src) frame.src = "demo/index.html"; };
// Links inside the demo open in a new tab, not inside the small frame.
frame.addEventListener("load", () => {
  try { frame.contentDocument.querySelectorAll('a[href^="http"]').forEach(a => a.target = "_blank"); } catch (e) {}
});
wide.addEventListener("change", load);
load();
