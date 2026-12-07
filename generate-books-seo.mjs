import fs from 'node:fs/promises';
import path from 'node:path';

const SITE_URL = 'https://nabiul.in';
const BOOKS_DIR = path.resolve('./books');
const TODAY = new Date().toISOString().slice(0, 10);

const CATEGORIES = [
  {
    key: 'islamic',
    name: 'Islamic Heritage',
    bnName: 'ইসলামিক বই ও তাফসীর',
    queries: ['"quran bangla"', '"hadith bangla"', '"tafsir bangla"', 'bangla islamic'],
    rowsPerQuery: 15
  },
  {
    key: 'bangla',
    name: 'Bengali Literature',
    bnName: 'বাংলা সাহিত্য ও উপন্যাস',
    queries: ['"humayun ahmed"', '"rabindranath tagore"', '"sarat chandra"', '"kazi nazrul islam"', '"bengali novel"'],
    rowsPerQuery: 15
  },
  {
    key: 'classics',
    name: 'World Classics & Mystery',
    bnName: 'বিশ্বসাহিত্য ও রহস্য',
    queries: ['"sherlock holmes"', '"english novel"'],
    rowsPerQuery: 15
  },
  {
    key: 'education',
    name: 'Education, Grammar & Tech',
    bnName: 'শিক্ষা, ব্যাকরণ ও প্রোগ্রামিং',
    queries: ['"english grammar"', '"bangla grammar"', '"arabic grammar"', '"python programming"'],
    rowsPerQuery: 12
  }
];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanText(val, fallback = '') {
  if (Array.isArray(val)) val = val[0];
  if (val === null || val === undefined) return fallback;
  return String(val).replace(/\s+/g, ' ').trim() || fallback;
}

function toSlug(title, identifier) {
  const ascii = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 55)
    .replace(/-+$/, '');
  const idPart = identifier
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 32)
    .replace(/^-|-$/g, '');
  return ascii ? `${ascii}-${idPart}` : idPart;
}

async function fetchBooksForQuery(query, rows = 15) {
  const fullQuery = `(${query}) AND mediatype:texts AND -access-restricted-item:true`;
  const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(fullQuery)}&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=language&fl[]=year&fl[]=downloads&fl[]=imagecount&output=json&rows=${rows}&page=1&sort[]=downloads%20desc`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${query}`);
  const data = await res.json();
  return data?.response?.docs || [];
}

function renderBookPage(book, category, relatedBooks) {
  const title = cleanText(book.title, book.identifier);
  const author = cleanText(book.creator, 'Unknown Author');
  const lang = cleanText(book.language, 'Bengali / English');
  const year = cleanText(book.year, '');
  const downloads = Number(book.downloads || 0).toLocaleString('en-US');
  const coverUrl = `https://archive.org/services/img/${encodeURIComponent(book.identifier)}`;
  const canonicalUrl = `${SITE_URL}/books/${book.slug}.html`;
  const readerUrl = `${SITE_URL}/?book=${encodeURIComponent(book.identifier)}&title=${encodeURIComponent(title)}&author=${encodeURIComponent(author)}`;

  const pageTitle = `${title} by ${author} — Read Online & Free PDF | Boighor (nabiul.in)`;
  const metaDesc = `Read "${title}" by ${author} online for free or download PDF on Boighor (nabiul.in). Category: ${category.name}. Language: ${lang}.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Book',
        name: title,
        author: { '@type': 'Person', name: author },
        inLanguage: lang,
        ...(year ? { datePublished: String(year) } : {}),
        image: coverUrl,
        url: canonicalUrl,
        publisher: { '@type': 'Organization', name: 'Boighor', url: SITE_URL },
        potentialAction: {
          '@type': 'ReadAction',
          target: readerUrl
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Boighor', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Books', item: `${SITE_URL}/books/` },
          { '@type': 'ListItem', position: 3, name: title, item: canonicalUrl }
        ]
      }
    ]
  };

  const relatedHtml = relatedBooks
    .filter((b) => b.slug !== book.slug)
    .slice(0, 6)
    .map(
      (b) => `<li><a href="./${escapeHtml(b.slug)}.html">${escapeHtml(b.title)}</a> <span>— ${escapeHtml(b.author)}</span></li>`
    )
    .join('\n          ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(metaDesc)}">
  <meta name="author" content="Nabiul Hasan">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="icon" type="image/png" href="../favicon.png">

  <meta property="og:type" content="book">
  <meta property="og:site_name" content="Boighor — nabiul.in">
  <meta property="og:title" content="${escapeHtml(title)} — ${escapeHtml(author)}">
  <meta property="og:description" content="${escapeHtml(metaDesc)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(coverUrl)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)} — ${escapeHtml(author)}">
  <meta name="twitter:description" content="${escapeHtml(metaDesc)}">
  <meta name="twitter:image" content="${escapeHtml(coverUrl)}">

  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>
    :root { --bg: #060911; --card: #10182b; --primary: #6366f1; --primary-light: #a5b4fc; --text: #f8fafc; --muted: #94a3b8; --border: rgba(255,255,255,0.1); }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; padding: 24px 16px; }
    .wrap { max-width: 860px; margin: 0 auto; }
    .nav { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-bottom: 24px; font-size: 0.9rem; color: var(--muted); }
    .nav a { color: var(--primary-light); text-decoration: none; }
    .nav a:hover { text-decoration: underline; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 24px; display: grid; grid-template-columns: 200px 1fr; gap: 24px; }
    .cover { width: 100%; border-radius: 12px; border: 1px solid var(--border); background: #0c1220; aspect-ratio: 3/4; object-fit: cover; }
    h1 { font-size: 1.65rem; line-height: 1.3; margin-bottom: 8px; }
    .author { color: var(--primary-light); font-size: 1.05rem; margin-bottom: 14px; }
    .meta { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
    .pill { background: rgba(255,255,255,0.06); border: 1px solid var(--border); padding: 4px 12px; border-radius: 999px; font-size: 0.84rem; color: var(--muted); }
    .cta-row { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 18px; }
    .btn { display: inline-block; padding: 12px 20px; border-radius: 12px; font-weight: 700; text-decoration: none; font-size: 0.95rem; }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-secondary { background: rgba(255,255,255,0.08); color: var(--text); border: 1px solid var(--border); }
    .desc { color: var(--muted); font-size: 0.95rem; }
    .related { margin-top: 28px; background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 20px 24px; }
    .related h2 { font-size: 1.15rem; margin-bottom: 12px; }
    .related ul { list-style: none; display: grid; gap: 8px; }
    .related a { color: var(--primary-light); text-decoration: none; font-weight: 600; }
    .related span { color: var(--muted); font-size: 0.88rem; }
    @media (max-width: 640px) { .card { grid-template-columns: 1fr; } .cover { max-width: 180px; } }
  </style>
</head>
<body>
  <div class="wrap">
    <nav class="nav" aria-label="Breadcrumb">
      <a href="../">Boighor Home</a> /
      <a href="./">Book Catalog</a> /
      <span>${escapeHtml(title)}</span>
    </nav>

    <main class="card">
      <img class="cover" src="${escapeHtml(coverUrl)}" alt="${escapeHtml(title)} cover" loading="eager">
      <div>
        <h1>${escapeHtml(title)}</h1>
        <p class="author">By ${escapeHtml(author)}</p>
        <div class="meta">
          <span class="pill">Category: ${escapeHtml(category.name)}</span>
          <span class="pill">Language: ${escapeHtml(lang)}</span>
          ${year ? `<span class="pill">Year: ${escapeHtml(year)}</span>` : ''}
          <span class="pill">Reads: ${escapeHtml(downloads)}</span>
        </div>
        <div class="cta-row">
          <a class="btn btn-primary" href="${escapeHtml(readerUrl)}">Read Online on Boighor</a>
          <a class="btn btn-secondary" href="${SITE_URL}/?q=${encodeURIComponent(author)}">More by Author</a>
        </div>
        <p class="desc">
          Read <strong>${escapeHtml(title)}</strong> by <strong>${escapeHtml(author)}</strong> directly in your browser with Boighor's distraction-free fullscreen reader, offline page caching, and Google Cloud sync on <a href="${SITE_URL}/" style="color:var(--primary-light)">nabiul.in</a>.
        </p>
      </div>
    </main>

    <section class="related">
      <h2>More in ${escapeHtml(category.name)} (${escapeHtml(category.bnName)})</h2>
      <ul>
          ${relatedHtml}
      </ul>
    </section>
  </div>
</body>
</html>
`;
}

function renderCatalogIndex(groupedBooks) {
  const sectionsHtml = groupedBooks
    .map(
      ({ category, books }) => `
    <section class="cat-section">
      <h2>${escapeHtml(category.name)} — ${escapeHtml(category.bnName)} (${books.length})</h2>
      <ul class="book-list">
        ${books
          .map(
            (b) =>
              `<li><a href="./${escapeHtml(b.slug)}.html">${escapeHtml(b.title)}</a> <span class="author">by ${escapeHtml(b.author)}</span></li>`
          )
          .join('\n        ')}
      </ul>
    </section>`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Full Book Catalog — Boighor Digital Library | nabiul.in</title>
  <meta name="description" content="Browse the complete curated catalog of Bengali, Islamic, world literature, science, and educational books on Boighor (nabiul.in).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${SITE_URL}/books/">
  <link rel="icon" type="image/png" href="../favicon.png">
  <style>
    :root { --bg: #060911; --card: #10182b; --primary-light: #a5b4fc; --text: #f8fafc; --muted: #94a3b8; --border: rgba(255,255,255,0.1); }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; padding: 28px 16px; }
    .wrap { max-width: 960px; margin: 0 auto; }
    header { margin-bottom: 28px; }
    header a { color: var(--primary-light); text-decoration: none; font-size: 0.95rem; }
    h1 { font-size: 2rem; margin: 10px 0 6px; }
    .sub { color: var(--muted); }
    .cat-section { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 22px; margin-bottom: 20px; }
    .cat-section h2 { font-size: 1.25rem; margin-bottom: 14px; color: var(--primary-light); }
    .book-list { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 10px 18px; }
    .book-list a { color: var(--text); text-decoration: none; font-weight: 600; }
    .book-list a:hover { color: var(--primary-light); text-decoration: underline; }
    .author { color: var(--muted); font-size: 0.85rem; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <a href="../">&larr; Back to Boighor Home (nabiul.in)</a>
      <h1>Boighor Book Catalog</h1>
      <p class="sub">Curated Bengali, Islamic, Classic Literature, and Educational Books by Nabiul Hasan.</p>
    </header>
    ${sectionsHtml}
  </div>
</body>
</html>
`;
}

function renderSitemap(allBooks) {
  const urls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${SITE_URL}/books/`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${SITE_URL}/namaztime/`, priority: '0.9', changefreq: 'daily' },
    ...allBooks.map((b) => ({
      loc: `${SITE_URL}/books/${b.slug}.html`,
      priority: '0.8',
      changefreq: 'monthly'
    }))
  ];

  const items = urls
    .map(
      (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>
`;
}

async function main() {
  await fs.mkdir(BOOKS_DIR, { recursive: true });
  const seenIds = new Set();
  const seenSlugs = new Set();
  const groupedBooks = [];
  const allBooks = [];

  for (const category of CATEGORIES) {
    const catBooks = [];
    for (const q of category.queries) {
      try {
        const docs = await fetchBooksForQuery(q, category.rowsPerQuery);
        for (const doc of docs) {
          if (!doc.identifier || seenIds.has(doc.identifier)) continue;
          const title = cleanText(doc.title, '');
          if (!title) continue;
          let slug = toSlug(title, doc.identifier);
          if (!slug || seenSlugs.has(slug)) continue;

          seenIds.add(doc.identifier);
          seenSlugs.add(slug);

          const normalized = {
            ...doc,
            title,
            author: cleanText(doc.creator, 'Unknown Author'),
            slug
          };
          catBooks.push(normalized);
          allBooks.push({ ...normalized, category });
        }
      } catch (err) {
        console.warn(`Warning for query ${q}:`, err.message);
      }
    }
    groupedBooks.push({ category, books: catBooks });
  }

  for (const { category, books } of groupedBooks) {
    for (const book of books) {
      const html = renderBookPage(book, category, books);
      await fs.writeFile(path.join(BOOKS_DIR, `${book.slug}.html`), html, 'utf8');
    }
  }

  await fs.writeFile(path.join(BOOKS_DIR, 'index.html'), renderCatalogIndex(groupedBooks), 'utf8');
  await fs.writeFile(path.resolve('./sitemap.xml'), renderSitemap(allBooks), 'utf8');

  console.log(`Generated ${allBooks.length} static book pages, books/index.html, and sitemap.xml!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
