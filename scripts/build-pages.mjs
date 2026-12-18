import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "docs");

const pages = [
  {
    source: "privacy.ts",
    constName: "PRIVACY_POLICY_TEXT",
    outDir: "privacy",
    navLabel: "Privacy",
    title: "Privacy Policy",
    description: "Halal Scout privacy policy and data practices.",
  },
  {
    source: "terms.ts",
    constName: "TERMS_OF_SERVICE_TEXT",
    outDir: "terms",
    navLabel: "Terms",
    title: "Terms of Service",
    description: "Halal Scout terms of service.",
  },
];

const support = {
  title: "Support",
  description: "Contact Halal Scout support.",
};

function extractTemplateLiteral(source, constName) {
  const marker = `export const ${constName} = \``;
  const start = source.indexOf(marker);
  if (start === -1) {
    throw new Error(`Could not find ${constName}`);
  }

  const bodyStart = start + marker.length;
  const end = source.indexOf("`;", bodyStart);
  if (end === -1) {
    throw new Error(`Could not find closing template literal for ${constName}`);
  }

  return source.slice(bodyStart, end).trim();
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function linkEmail(value) {
  return escapeHtml(value).replaceAll(
    "halalscouts@gmail.com",
    '<a href="mailto:halalscouts@gmail.com">halalscouts@gmail.com</a>',
  );
}

function renderLegalText(rawText) {
  const lines = rawText.split(/\r?\n/);
  const heading = lines.shift();
  const preamble = [];
  const sections = [];
  let current = null;
  let currentList = null;

  function closeList() {
    if (currentList) {
      current.content.push({ type: "list", items: currentList });
      currentList = null;
    }
  }

  for (const line of lines) {
    const isContinuation = /^\s+\S/.test(line);
    const trimmed = line.trim();

    if (!trimmed) {
      closeList();
      continue;
    }

    const sectionMatch = trimmed.match(/^(\d+(?:\.\d+)?)\)\s+(.*)$/);
    if (sectionMatch) {
      closeList();
      current = {
        number: sectionMatch[1],
        title: sectionMatch[2],
        content: [],
      };
      sections.push(current);
      continue;
    }

    if (!current) {
      if (isContinuation && preamble.length > 0) {
        preamble[preamble.length - 1] += ` ${trimmed}`;
      } else {
        preamble.push(trimmed);
      }
      continue;
    }

    if (trimmed.startsWith("- ")) {
      currentList ??= [];
      currentList.push(trimmed.slice(2));
      continue;
    }

    if (isContinuation) {
      const previous = current.content.at(-1);
      if (previous?.type === "paragraph") {
        previous.text += ` ${trimmed}`;
        continue;
      }
    }

    closeList();
    current.content.push({ type: "paragraph", text: trimmed });
  }

  closeList();

  const preambleHtml = preamble
    .map((line) => `<p class="meta-line">${linkEmail(line)}</p>`)
    .join("\n");

  const sectionsHtml = sections
    .map((section) => {
      const content = section.content
        .map((block) => {
          if (block.type === "list") {
            return `<ul>${block.items.map((item) => `<li>${linkEmail(item)}</li>`).join("")}</ul>`;
          }

          return `<p>${linkEmail(block.text)}</p>`;
        })
        .join("\n");

      return `<section class="legal-section" id="section-${section.number.replace(".", "-")}">
  <h2>${escapeHtml(section.number)}) ${escapeHtml(section.title)}</h2>
  ${content}
</section>`;
    })
    .join("\n");

  return {
    heading: heading ?? "",
    html: `${preambleHtml}\n${sectionsHtml}`,
  };
}

function shell({ title, description, pathPrefix = ".", body }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} | Halal Scout</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="stylesheet" href="${pathPrefix}/assets/styles.css">
</head>
<body>
  <header class="site-header">
    <nav class="nav" aria-label="Main navigation">
      <a class="brand" href="${pathPrefix}/">Halal Scout</a>
      <div class="nav-links">
        <a href="${pathPrefix}/privacy/">Privacy</a>
        <a href="${pathPrefix}/terms/">Terms</a>
        <a href="${pathPrefix}/support/">Support</a>
      </div>
    </nav>
  </header>
  <main>
    ${body}
  </main>
  <footer class="site-footer">
    <p>&copy; 2026 Halal Scout. Contact <a href="mailto:halalscouts@gmail.com">halalscouts@gmail.com</a>.</p>
  </footer>
</body>
</html>
`;
}

function legalPage({ title, description, rendered }) {
  return shell({
    title,
    description,
    pathPrefix: "..",
    body: `<article class="legal-document">
      <header class="page-title">
        <p class="eyebrow">Legal</p>
        <h1>${escapeHtml(rendered.heading || title)}</h1>
      </header>
      ${rendered.html}
    </article>`,
  });
}

function indexPage() {
  return shell({
    title: "Legal and Support",
    description: "Public legal and support pages for Halal Scout.",
    pathPrefix: ".",
    body: `<section class="home">
      <div class="home-copy">
        <p class="eyebrow">Halal Scout</p>
        <h1>Legal and Support</h1>
        <p>Public policy, terms, and support contact pages for App Store review and user support.</p>
      </div>
      <div class="link-grid" aria-label="Legal and support pages">
        <a class="link-card" href="./privacy/">
          <span>Privacy Policy</span>
          <small>Data practices, permissions, and contact details</small>
        </a>
        <a class="link-card" href="./terms/">
          <span>Terms of Service</span>
          <small>Rules, disclaimers, and user content terms</small>
        </a>
        <a class="link-card" href="./support/">
          <span>Support</span>
          <small>Contact information for app support and legal notices</small>
        </a>
      </div>
    </section>`,
  });
}

function supportPage() {
  return shell({
    title: support.title,
    description: support.description,
    pathPrefix: "..",
    body: `<article class="legal-document support-document">
      <header class="page-title">
        <p class="eyebrow">Support</p>
        <h1>Halal Scout Support</h1>
      </header>
      <section class="legal-section">
        <h2>Contact</h2>
        <p>For support questions, privacy requests, legal notices, account deletion help, or content reports, email <a href="mailto:halalscouts@gmail.com">halalscouts@gmail.com</a>.</p>
        <p>Halal Scout is operated as a personal project by an individual, not a company.</p>
      </section>
      <section class="legal-section">
        <h2>Account Deletion</h2>
        <p>You can start account deletion in the app from Settings &gt; Delete account. If you cannot access the app or need help with a deletion request, email support from the address above.</p>
      </section>
      <section class="legal-section">
        <h2>Related Pages</h2>
        <ul>
          <li><a href="../privacy/">Privacy Policy</a></li>
          <li><a href="../terms/">Terms of Service</a></li>
        </ul>
      </section>
    </article>`,
  });
}

const styles = `:root {
  color-scheme: light;
  --background: #f7f8f3;
  --surface: #ffffff;
  --text: #18201b;
  --muted: #5e675f;
  --border: #dce2d9;
  --accent: #16734f;
  --accent-dark: #0f5239;
  --focus: #f3b63f;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--text);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  line-height: 1.6;
}

a {
  color: var(--accent-dark);
  text-decoration-thickness: 0.08em;
  text-underline-offset: 0.18em;
}

a:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
}

.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.nav {
  width: min(1080px, calc(100% - 32px));
  min-height: 68px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  color: var(--text);
  font-weight: 800;
  font-size: 1.08rem;
  text-decoration: none;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
}

.nav-links a {
  color: var(--muted);
  font-size: 0.95rem;
  font-weight: 650;
  text-decoration: none;
}

.nav-links a:hover,
.brand:hover {
  color: var(--accent-dark);
}

.home {
  width: min(1080px, calc(100% - 32px));
  min-height: calc(100vh - 137px);
  margin: 0 auto;
  padding: 72px 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 420px);
  align-items: center;
  gap: 48px;
}

.home-copy h1,
.page-title h1 {
  margin: 0;
  font-size: clamp(2.1rem, 4vw, 4.2rem);
  line-height: 1.05;
}

.home-copy p:last-child {
  max-width: 620px;
  margin: 22px 0 0;
  color: var(--muted);
  font-size: 1.14rem;
}

.eyebrow {
  margin: 0 0 12px;
  color: var(--accent-dark);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.link-grid {
  display: grid;
  gap: 14px;
}

.link-card {
  display: grid;
  gap: 8px;
  min-height: 112px;
  padding: 20px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  text-decoration: none;
}

.link-card:hover {
  border-color: var(--accent);
}

.link-card span {
  font-weight: 800;
  font-size: 1.05rem;
}

.link-card small {
  color: var(--muted);
  font-size: 0.94rem;
}

.legal-document {
  width: min(820px, calc(100% - 32px));
  margin: 0 auto;
  padding: 56px 0 72px;
}

.page-title {
  padding-bottom: 28px;
  border-bottom: 1px solid var(--border);
}

.meta-line {
  margin: 10px 0;
  color: var(--muted);
  font-weight: 650;
}

.legal-section {
  padding: 28px 0;
  border-bottom: 1px solid var(--border);
}

.legal-section h2 {
  margin: 0 0 14px;
  font-size: 1.2rem;
  line-height: 1.25;
}

.legal-section p,
.legal-section ul {
  margin: 12px 0 0;
}

.legal-section ul {
  padding-left: 1.4rem;
}

.legal-section li + li {
  margin-top: 8px;
}

.support-document {
  min-height: calc(100vh - 137px);
}

.site-footer {
  background: var(--surface);
  border-top: 1px solid var(--border);
}

.site-footer p {
  width: min(1080px, calc(100% - 32px));
  min-height: 68px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  color: var(--muted);
  font-size: 0.92rem;
}

@media (max-width: 760px) {
  .nav {
    align-items: flex-start;
    flex-direction: column;
    justify-content: center;
    padding: 16px 0;
  }

  .nav-links {
    justify-content: flex-start;
    gap: 12px;
  }

  .home {
    min-height: auto;
    padding: 44px 0 56px;
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .legal-document {
    padding: 40px 0 56px;
  }

  .site-footer p {
    min-height: 84px;
    align-items: flex-start;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
  }
}
`;

await mkdir(path.join(docsDir, "assets"), { recursive: true });
await mkdir(path.join(docsDir, "privacy"), { recursive: true });
await mkdir(path.join(docsDir, "terms"), { recursive: true });
await mkdir(path.join(docsDir, "support"), { recursive: true });

await writeFile(path.join(docsDir, ".nojekyll"), "");
await writeFile(path.join(docsDir, "assets", "styles.css"), styles);
await writeFile(path.join(docsDir, "index.html"), indexPage());
await writeFile(path.join(docsDir, "support", "index.html"), supportPage());

for (const page of pages) {
  const source = await readFile(path.join(root, page.source), "utf8");
  const text = extractTemplateLiteral(source, page.constName);
  const rendered = renderLegalText(text);
  await writeFile(
    path.join(docsDir, page.outDir, "index.html"),
    legalPage({ ...page, rendered }),
  );
}
