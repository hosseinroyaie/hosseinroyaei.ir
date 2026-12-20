const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const { marked } = require("marked");

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const POSTS = path.join(ROOT, "content", "posts");
const SITE = "https://hosseinroyaei.ir";
const SITE_NAME = "حسین رویائی | وکیل پایه یک دادگستری";

function rmrf(p) { fs.rmSync(p, { recursive: true, force: true }); }
function mkdir(p) { fs.mkdirSync(p, { recursive: true }); }
function copy(src, dst) {
  if (!fs.existsSync(src)) return;
  mkdir(path.dirname(dst));
  fs.cpSync(src, dst, { recursive: true });
}
function esc(s = "") {
  return String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
}
function slugify(s) {
  return String(s || "").trim().toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "article";
}
function dateFa(d) {
  if (!d) return "";
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return String(d);
  return new Intl.DateTimeFormat("fa-IR", { year:"numeric", month:"long", day:"numeric" }).format(dt);
}
function shell(title, description, canonical, body, type = "website", structuredData = null) {
  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#101d32">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="${esc(type)}">
<meta property="og:locale" content="fa_IR">
<meta property="og:site_name" content="وکیل حسین رویائی">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta name="twitter:card" content="summary">
${structuredData ? `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>` : ""}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--navy:#101d32;--navy2:#172943;--gold:#c6a66a;--cream:#f7f5f0;--ink:#202a38;--muted:#687386}
*{box-sizing:border-box}body{margin:0;background:var(--cream);color:var(--ink);font-family:Vazirmatn,Tahoma,sans-serif;line-height:2}
a{color:inherit;text-decoration:none}.container{width:min(920px,92%);margin:auto}
header{background:var(--navy);color:#fff;border-bottom:1px solid rgba(198,166,106,.3)}
.nav{min-height:72px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}
.brand{font-weight:800}.brand span{color:var(--gold)}nav{display:flex;gap:20px;font-size:14px}nav a:hover,.back:hover{color:var(--gold)}
.hero{background:linear-gradient(125deg,var(--navy),var(--navy2));color:#fff;padding:58px 0}
.eyebrow{color:var(--gold);font-size:13px;font-weight:700}.hero h1{font-size:clamp(28px,5vw,42px);line-height:1.5;margin:8px 0}
.hero p{color:#cbd4df;margin:0;max-width:700px}
main{padding:54px 0 80px}.intro{color:var(--muted);margin-top:-12px;margin-bottom:28px}
.posts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.post{background:#fff;border:1px solid #e9e4da;border-radius:8px;padding:22px;box-shadow:0 10px 28px rgba(25,35,50,.04)}
.post small,.meta{color:#98763c;font-size:13px}.post h2{font-size:20px;line-height:1.7;color:var(--navy);margin:8px 0}.post p{font-size:14px;color:var(--muted);margin:0 0 12px}.read{font-size:14px;color:#8a682f;font-weight:700}
.article{background:#fff;border:1px solid #e9e4da;border-radius:8px;padding:clamp(22px,5vw,48px)}
.article h1{color:var(--navy);line-height:1.6;font-size:clamp(27px,4vw,38px);margin:0 0 8px}
.article h2,.article h3{color:var(--navy);margin-top:1.8em}.article p,.article li{line-height:2.2}.article img{max-width:100%;height:auto;border-radius:8px}
.article blockquote{border-right:3px solid var(--gold);margin:20px 0;padding:8px 18px;background:#faf8f3;color:#596273}
.article a{color:#8a682f;text-decoration:underline}.article ul,.article ol{padding-right:25px}
.featured{width:100%;max-height:420px;object-fit:cover;border-radius:8px;margin:18px 0}
.back{display:inline-block;color:#8a682f;font-weight:700;margin-bottom:20px}
footer{background:#0b1525;color:#aeb8c6;padding:22px 0;font-size:13px}
@media(max-width:680px){.posts{grid-template-columns:1fr}.nav{padding:12px 0}nav{gap:12px;flex-wrap:wrap}.hero{padding:42px 0}}
</style>
</head>
<body>
<header><div class="container nav"><a class="brand" href="/">حسین <span>رویائی</span></a><nav><a href="/">صفحه اصلی</a><a href="/blog/">مقالات حقوقی</a><a href="/#contact">تماس</a></nav></div></header>
${body}
<footer><div class="container">© تمامی حقوق این وب‌سایت محفوظ است. | حسین رویائی، وکیل پایه یک دادگستری</div></footer>
</body></html>`;
}

rmrf(DIST);
mkdir(DIST);
copy(path.join(ROOT, "index.html"), path.join(DIST, "index.html"));
copy(path.join(ROOT, "admin"), path.join(DIST, "admin"));
copy(path.join(ROOT, "images"), path.join(DIST, "images"));
copy(path.join(ROOT, "about-hossein-royaei"), path.join(DIST, "about-hossein-royaei"));

const files = fs.existsSync(POSTS) ? fs.readdirSync(POSTS).filter(f => f.endsWith(".md")) : [];
const posts = [];
for (const file of files) {
  const raw = fs.readFileSync(path.join(POSTS, file), "utf8");
  const parsed = matter(raw);
  const d = parsed.data || {};
  if (d.draft === true || d.published === false) continue;
  const slug = slugify(d.slug || path.basename(file, ".md"));
  const title = d.title || slug;
  const description = d.description || "";
  const date = d.date || "";
  const category = d.category || "یادداشت‌های حقوقی";
  const image = d.featured_image || "";
  const html = marked.parse(parsed.content || "");
  const url = `${SITE}/blog/${slug}/`;
  posts.push({ slug, title, description, date, category, image, html, url });
}

posts.sort((a,b) => new Date(b.date || 0) - new Date(a.date || 0));

const cards = posts.length ? posts.map(p => `
<article class="post">
  <small>${esc(p.category)}${p.date ? " · " + esc(dateFa(p.date)) : ""}</small>
  <h2><a href="/blog/${esc(p.slug)}/">${esc(p.title)}</a></h2>
  <p>${esc(p.description)}</p>
  <a class="read" href="/blog/${esc(p.slug)}/">مطالعه مقاله ←</a>
</article>`).join("\n") : `<div class="post"><h2>مقالات به‌زودی منتشر می‌شوند</h2><p>یادداشت‌ها و تحلیل‌های حقوقی در این بخش منتشر خواهند شد.</p></div>`;

const blogBody = `<section class="hero"><div class="container"><div class="eyebrow">دانش و تحلیل حقوقی</div><h1>مقالات حقوقی وکیل حسین رویائی</h1><p>مطالب تحلیلی در حوزه اسناد تجاری، حقوق شرکت‌ها، قراردادها، املاک و اجرای احکام مدنی.</p></div></section>
<main class="container"><p class="intro">آخرین مقالات و یادداشت‌های منتشرشده؛ برای آشنایی با خدمات حقوقی <a href="/" style="color:#8a682f;font-weight:700">وکیل حسین رویائی، وکیل پایه یک دادگستری</a> و حوزه‌های فعالیت ایشان نیز می‌توانید صفحه اصلی را ببینید.</p><div class="posts">${cards}</div></main>`;
mkdir(path.join(DIST, "blog"));
fs.writeFileSync(path.join(DIST, "blog", "index.html"),
  shell("مقالات حقوقی وکیل حسین رویائی", "مقالات و یادداشت‌های حقوقی وکیل حسین رویائی، وکیل پایه یک دادگستری.", `${SITE}/blog/`, blogBody, "website", {"@context":"https://schema.org","@type":"CollectionPage","name":"مقالات حقوقی وکیل حسین رویائی","url":`${SITE}/blog/`,"inLanguage":"fa-IR","about":{"@type":"Person","name":"حسین رویائی","url":`${SITE}/`}}), "utf8");

for (const p of posts) {
  const imageHtml = p.image ? `<img class="featured" src="${esc(p.image)}" alt="${esc(p.title)}">` : "";
  const articleBody = `<main class="container"><a class="back" href="/blog/">← بازگشت به مقالات</a><article class="article">
<div class="meta">${esc(p.category)}${p.date ? " · " + esc(dateFa(p.date)) : ""}</div>
<h1>${esc(p.title)}</h1>${imageHtml}<div class="article-content">${p.html}</div>
<div class="author-note" style="margin-top:38px;padding:22px;border:1px solid #e3d4b5;border-right:4px solid #c6a66a;border-radius:8px;background:#faf8f3"><strong style="color:#101d32">نیاز به بررسی حقوقی در زمینه چک و اسناد تجاری دارید؟</strong><p style="margin:8px 0">برای آشنایی با سوابق و حوزه‌های فعالیت <a href="/" style="color:#8a682f;font-weight:700">وکیل حسین رویائی، وکیل پایه یک دادگستری</a>، عضو کانون وکلای دادگستری مرکز، به صفحه اصلی مراجعه کنید. همچنین می‌توانید <a href="/#contact" style="color:#8a682f;font-weight:700">از طریق راه‌های ارتباطی</a> با دفتر تماس بگیرید.</p><a class="read" href="/blog/">مطالعه سایر مقالات حقوقی ←</a></div>
</article></main>`;
  const dir = path.join(DIST, "blog", p.slug);
  mkdir(dir);
  fs.writeFileSync(path.join(dir, "index.html"),
    shell(`${p.title} | حسین رویائی`, p.description || p.title, p.url, articleBody, "article", {"@context":"https://schema.org","@type":"Article","headline":p.title,"description":p.description || p.title,"mainEntityOfPage":{"@type":"WebPage","@id":p.url},"url":p.url,"inLanguage":"fa-IR","author":{"@type":"Person","name":"حسین رویائی","url":`${SITE}/`},...(p.date && !Number.isNaN(new Date(p.date).getTime()) ? {"datePublished":new Date(p.date).toISOString()} : {})}), "utf8");
}

const sitemapUrls = [`${SITE}/`, `${SITE}/about-hossein-royaei/`, `${SITE}/blog/`, ...posts.map(p => p.url)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map(u => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>`;
fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemap, "utf8");

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;
fs.writeFileSync(path.join(DIST, "robots.txt"), robots, "utf8");
fs.writeFileSync(path.join(DIST, "_redirects"), "/blog /blog/ 301\n", "utf8");
console.log(`Built site with ${posts.length} published article(s).`);
