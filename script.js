(() => {
  const d = portfolio;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Greeting ----------
  const firstName = d.name.split(" ")[0];
  $("logo-name").textContent = d.name;
  $("hero-name").textContent = firstName;
  $("hero-role").textContent = d.role;
  $("hero-greeting").textContent = d.greeting;
  if (d.resume) $("resume-btn").href = d.resume;
  else $("resume-btn").remove();

  const socialsHTML = d.socials
    .map((s) => `<a class="s-${s.name.toLowerCase()}" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.name)}" title="${esc(s.name)}"><i class="${s.icon}"></i></a>`)
    .join("");
  $("hero-socials").innerHTML = socialsHTML;
  $("contact-socials").innerHTML = socialsHTML;

  // ---------- What I do ----------
  $("what-i-do").innerHTML = d.whatIDo
    .map((w) => `
      <div class="what-row">
        <div class="icon-cloud card">
          ${w.icons.map(([n, c]) => `<div class="skill-icon"><i class="${c}"></i><small>${esc(n)}</small></div>`).join("")}
        </div>
        <div class="what-text">
          <h3>${esc(w.title)}</h3>
          ${w.points.map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>
      </div>`)
    .join("");

  $("skill-groups").innerHTML = d.skillGroups
    .map((g) => `<div class="skill-group card"><h4>${esc(g.name)}</h4>${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div>`)
    .join("");

  // ---------- Education ----------
  $("education-list").innerHTML = d.education
    .map((e) => `
      <div class="edu-card card">
        <div class="edu-logo"><i class="fa-solid fa-graduation-cap"></i></div>
        <div>
          <h3>${esc(e.school)}</h3>
          <p><strong>${esc(e.degree)}</strong></p>
          <p class="meta">${esc(e.duration)} · ${esc(e.detail)}</p>
        </div>
      </div>`)
    .join("");

  // ---------- Experience ----------
  $("experience-list").innerHTML = d.experience
    .map((x) => `
      <div class="exp-card card">
        <div class="exp-banner"><h3>${esc(x.company)}</h3></div>
        <div class="exp-body">
          <h4>${esc(x.role)}</h4>
          <p class="meta">${esc(x.duration)}</p>
          <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
      </div>`)
    .join("");

  // ---------- Projects ----------
  $("project-groups").innerHTML = d.projectGroups
    .map((g) => `
      <h3 class="group-title">${esc(g.title)}</h3>
      <div class="project-grid">
        ${g.projects.map((p) => `
          <div class="project-card card">
            <h4>${esc(p.name)}</h4>
            <div>${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
            <ul>${p.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
            <div class="project-links">
              ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code</a>` : ""}
              ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ""}
            </div>
          </div>`).join("")}
      </div>`)
    .join("");

  // ---------- Certifications ----------
  $("cert-list").innerHTML = d.certifications
    .map((c) => `<div class="cert-card card"><i class="${c.icon}"></i><h4>${esc(c.title)}</h4><p>${esc(c.issuer)}</p></div>`)
    .join("");

  // ---------- Contact ----------
  $("contact-lines").innerHTML =
    (d.phone ? `<a href="tel:${esc(d.phone.replace(/\s/g, ""))}"><i class="fa-solid fa-phone"></i> ${esc(d.phone)}</a>` : "") +
    `<a href="mailto:${esc(d.email)}" id="email-link" title="Click to copy"><i class="fa-solid fa-envelope"></i> ${esc(d.email)}</a>`;

  // Copy the email on click (mailto does nothing on PCs without a mail app)
  const toast = document.createElement("div");
  toast.className = "toast";
  document.body.appendChild(toast);
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => toast.classList.remove("show"), 2200);
  };
  $("email-link").addEventListener("click", (e) => {
    if (!navigator.clipboard) return; // fall back to mailto
    e.preventDefault();
    navigator.clipboard.writeText(d.email).then(
      () => showToast("Email copied: " + d.email),
      () => (location.href = `mailto:${d.email}`)
    );
  });

  // ---------- Theme toggle ----------
  const toggle = $("theme-toggle");
  const setIcon = () =>
    (toggle.innerHTML = document.documentElement.classList.contains("dark")
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>');
  setIcon();
  toggle.addEventListener("click", () => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
    setIcon();
  });

  // close mobile menu after clicking a link
  document.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => ($("menu-btn").checked = false)));

  // ---------- Scroll reveal & back-to-top ----------
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("visible"), io.unobserve(e.target))),
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const toTop = $("to-top");
  addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 500));
  toTop.addEventListener("click", () => scrollTo({ top: 0 }));

  // ---------- Terminal typing animation ----------
  const lines = [
    ["cmd", "$ git push origin main"],
    ["", "→ Jenkins: build #128 triggered"],
    ["ok", "✔ Unit tests passed"],
    ["ok", "✔ SonarQube quality gate: PASSED"],
    ["ok", "✔ Trivy scan: 0 critical vulnerabilities"],
    ["ok", "✔ Docker image pushed to registry"],
    ["cmd", "$ terraform apply -auto-approve"],
    ["ok", "✔ Apply complete! Resources: 12 added"],
    ["cmd", "$ argocd app sync portfolio"],
    ["ok", "✔ Synced to EKS · Healthy"],
    ["", "📈 Grafana: all systems green"],
  ];
  const body = $("terminal-body");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let li = 0, ci = 0, html = "";
  const tick = () => {
    if (li >= lines.length) {
      body.innerHTML = html + '<span class="cursor">&nbsp;</span>';
      setTimeout(() => { li = 0; ci = 0; html = ""; tick(); }, 4000);
      return;
    }
    const [cls, text] = lines[li];
    if (reduce) { html += `<span class="${cls}">${esc(text)}</span>\n`; li++; return tick(); }
    ci++;
    body.innerHTML = html + `<span class="${cls}">${esc(text.slice(0, ci))}</span><span class="cursor">&nbsp;</span>`;
    if (ci >= text.length) { html += `<span class="${cls}">${esc(text)}</span>\n`; li++; ci = 0; setTimeout(tick, 350); }
    else setTimeout(tick, cls === "cmd" ? 45 : 18);
  };
  tick();
})();
