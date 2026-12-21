// Builds the Zaytable Instagram posts (1080×1350, 4:5) as posts.html, then renders post-1.png … post-6.png.
// Run from the repo root:  node marketing/instagram/build.mjs
// Needs Google Chrome, the client's node_modules (qrcode), and puppeteer-core in PPTR_DIR (a folder with node_modules).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, '../../client/package.json'));
const QRCode = require('qrcode');

const DEMO = 'https://zippy-selkie-5b4945.netlify.app/menu/901045f86a25f4434ed0393c4051830e7511016ff9fb5b6f';
const SITE = 'https://zaytable.vercel.app';
const svg = (v) => QRCode.toString(v, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#21150F', light: '#FFF8EE' } });
const QRS = { [DEMO]: await svg(DEMO), [SITE]: await svg(SITE) };
const qr = (v) => QRS[v];
const img = (f) => pathToFileURL(join(here, '../../client/public/brochure', f)).href;

const WA = '+91 79001 53894';
const MARK_SVG = readFileSync(join(here, '../../brand/zaytable-mark.svg'), 'utf8').replace(/ width="\d+" height="\d+"/, ' class="logo-mark"');
const MARK = `<span class="mark">${MARK_SVG}<span>ZAYTABLE<i>.</i></span></span>`;
const foot = (n, dark) => `<div class="foot ${dark ? 'on-dark' : ''}"><span>${MARK}</span><span>zaytable.vercel.app</span><span>0${n} / 06</span></div>`;

const posts = [
  // 1 · hero
  `<section class="post dark">
    <img class="bg" src="${img('cover.jpg')}" alt="">
    <div class="shade"></div>
    <div class="top on-dark"><span class="toplogo">${MARK}</span><span><b class="dot"></b> Taking new restaurants</span></div>
    <div class="bottom">
      <p class="kick pink">Scan · Browse · Turn in 3D · Dine</p>
      <h1 class="display xl">Menus guests <em>love</em> to scan.</h1>
      <p class="lede">Branded QR table cards and a menu that opens in the browser in about a second, with dish photos or 3D models guests can turn before they order.</p>
      <div class="chips"><span>No app</span><span>Veg filter</span><span>English & Hindi</span><span>0% commission</span></div>
    </div>
    ${foot(1, true)}
  </section>`,

  // 2 · the problem
  `<section class="post burgundy">
    <p class="kick pink pad">The problem</p>
    <h2 class="display l pad">Paper menus are <em>costing</em> you.</h2>
    <ol class="problems inset">
      <li><span>01</span><div><b>Costly reprints</b><p>Every price swing or sold-out dish means scratch-outs or a whole new print run.</p></div></li>
      <li><span>02</span><div><b>Worn menus, slow tables</b><p>Stained cards dull the first impression. Big tables wait to pass copies around.</p></div></li>
      <li><span>03</span><div><b>No pictures to crave</b><p>Plain lists sell nothing. Photos and 3D sell starters, drinks and desserts.</p></div></li>
    </ol>
    <p class="answer pad">Zaytable fixes all three with one QR on every table.</p>
    ${foot(2, true)}
  </section>`,

  // 3 · the menu
  `<section class="post cream">
    <div class="split">
      <div class="copy">
        <p class="kick">The menu</p>
        <h2 class="display l">Turn it. Zoom it. <em>Order</em> it.</h2>
        <ul class="ticks">
          <li><b>~1 s</b> to open, on any phone camera</li>
          <li><b>2D or 3D</b> dishes, whichever suits you</li>
          <li><b>Veg marks</b>, search and categories</li>
          <li><b>Same-day</b> price and stock changes</li>
        </ul>
      </div>
      <div class="phone"><div class="screen"><img src="${img('menu-phone.jpg')}" alt=""></div></div>
    </div>
    <dl class="stats inset"><div><dd>~1 s</dd><dt>Menu opens</dt></div><div><dd>0</dd><dt>Apps to install</dt></div><div><dd>7 days</dd><dt>Card to table</dt></div><div><dd>0%</dd><dt>Commission</dt></div></dl>
    ${foot(3)}
  </section>`,

  // 4 · process
  `<section class="post ink">
    <img class="bg dim" src="${img('kitchen.jpg')}" alt="">
    <div class="shade2"></div>
    <div class="pad rel" style="margin-top:96px">
      <p class="kick pink">How it works</p>
      <h2 class="display l">Kitchen to every table in <em>seven days.</em></h2>
    </div>
    <ol class="steps inset rel">
      <li><span>Day 1–2</span><b>Send your menu</b><p>A PDF or a photo on WhatsApp. We design your branded menu and dish photos.</p></li>
      <li><span>Within 48 h</span><b>Approve a preview</b><p>A live link to check every dish, price and photo on your own phone.</p></li>
      <li><span>Day 7</span><b>Cards on tables</b><p>Acrylic or wood QR cards with your branding, one for every table.</p></li>
    </ol>
    ${foot(4, true)}
  </section>`,

  // 5 · pricing
  `<section class="post cream">
    <p class="kick pad">Packages</p>
    <h2 class="display l pad" style="font-size:82px">One setup fee, then a <em>small</em> monthly plan.</h2>
    <div class="plans pad">
      ${[
        ['Starter', 'Small cafés and outlets', '₹1,200', '₹299', ['5 QR table cards', 'Menu website', 'Branded table design']],
        ['Business', 'Growing restaurants', '₹2,199', '₹499', ['7 QR table cards', 'Management dashboard', 'Priority support'], true],
        ['Premium', 'Modern restaurants', '₹3,299', '₹649', ['10 QR table cards', 'Revenue and profit tracking', 'Google Reviews integration']],
      ]
        .map(
          ([n, f, s, m, list, hot]) => `<div class="plan ${hot ? 'hot' : ''}">
            <div class="ph"><b>${n}</b>${hot ? '<span>Most popular</span>' : ''}</div>
            <p class="for">${f}</p>
            <p class="price">${s}<small>setup</small></p>
            <p class="mo">then <b>${m} / month</b></p>
            <ul>${list.map((x) => `<li>${x}</li>`).join('')}</ul>
          </div>`,
        )
        .join('')}
    </div>
    <p class="note pad">Prices in INR · hosting and updates included · 0% commission</p>
    ${foot(5)}
  </section>`,

  // 6 · try the demo
  `<section class="post burgundy">
    <div class="pad">
      <p class="kick pink">Try it now</p>
      <h2 class="display l">Scan. Order like a <em>guest.</em></h2>
    </div>
    <div class="demo pad">
      <div class="qrcard">
        <p class="qk">Main QR · live ordering demo</p>
        <div class="qr">${qr(DEMO)}</div>
      </div>
      <div class="cta">
        <p class="big">Free custom demo in 48 hours.</p>
        <p class="small">Send your menu PDF or photo on WhatsApp and we’ll send back a live preview of your own menu.</p>
        <p class="wa"><span>WhatsApp</span>${WA}</p>
        <p class="wa mail"><span>Email</span>zaytable.zota@gmail.com</p>
        <div class="siteqr"><div class="qr sm">${qr(SITE)}</div><span>Visit the site</span></div>
      </div>
    </div>
    <dl class="stats light inset"><div><dd>~1 s</dd><dt>Menu opens</dt></div><div><dd>0</dd><dt>Apps needed</dt></div><div><dd>7 days</dd><dt>To your tables</dt></div><div><dd>0%</dd><dt>Commission</dt></div></dl>
    ${foot(6, true)}
  </section>`,
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=block');
*{box-sizing:border-box;margin:0;padding:0}
body{background:#ddd;font-family:'Inter Tight',sans-serif;color:#21150F}
.post{position:relative;width:1080px;height:1350px;overflow:hidden;display:flex;flex-direction:column;margin:0 auto 40px}
.cream{background:#FFF8EE}.burgundy{background:#6B0F1A;color:#FFF8EE}.dark,.ink{background:#21150F;color:#FFF8EE}
.pad{padding-left:88px;padding-right:88px}.inset{margin-left:88px;margin-right:88px}.rel{position:relative}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.bg.dim{opacity:.55}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(33,21,15,.65) 0%,rgba(33,21,15,0) 26%,rgba(33,21,15,.55) 42%,#21150F 74%)}
.shade2{position:absolute;inset:0;background:linear-gradient(180deg,#21150F 8%,rgba(33,21,15,.55) 45%,#21150F 92%)}
.display{font-family:Archivo,sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:-.03em;line-height:.9}
.display em{font-family:'Instrument Serif',serif;font-weight:400;font-style:italic;text-transform:none;letter-spacing:-.01em;color:#F6C9C0}
.cream .display em{color:#6B0F1A}
.xl{font-size:118px}.l{font-size:92px;margin-top:22px}
.kick{font-family:'JetBrains Mono',monospace;font-size:22px;letter-spacing:.2em;text-transform:uppercase;color:#6B0F1A;display:flex;align-items:center;gap:18px}
.kick::before{content:'';width:48px;height:2px;background:currentColor;opacity:.6}
.kick.pink{color:#F6C9C0}
.stats{display:grid;grid-template-columns:repeat(4,1fr);margin-top:auto;margin-bottom:150px;border-top:2px solid rgba(33,21,15,.14);padding-top:26px}
.stats dd{font-family:Archivo,sans-serif;font-weight:900;font-size:54px;letter-spacing:-.02em;color:#6B0F1A}
.stats dt{margin-top:6px;font-family:'JetBrains Mono',monospace;font-size:17px;letter-spacing:.14em;text-transform:uppercase;color:rgba(33,21,15,.55)}
.post > .kick.pad:first-child,.post > .pad:first-child{margin-top:96px}
.top{position:relative;display:flex;justify-content:space-between;padding:64px 88px 0;font-family:'JetBrains Mono',monospace;font-size:20px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,248,238,.85)}
.dot{display:inline-block;width:12px;height:12px;border-radius:50%;background:#F6C9C0;margin-right:10px}
.bottom{position:relative;margin-top:auto;padding:0 88px 150px}
.bottom h1{margin-top:24px}
.lede{margin-top:30px;font-size:31px;line-height:1.4;color:rgba(255,248,238,.8);max-width:860px}
.chips{display:flex;gap:14px;margin-top:36px;flex-wrap:wrap}
.chips span{border:2px solid rgba(255,248,238,.35);border-radius:6px;padding:12px 20px;font-family:'JetBrains Mono',monospace;font-size:20px;letter-spacing:.12em;text-transform:uppercase}
.foot{position:absolute;left:88px;right:88px;bottom:56px;display:flex;justify-content:space-between;align-items:center;font-family:'JetBrains Mono',monospace;font-size:19px;letter-spacing:.18em;text-transform:uppercase;color:rgba(33,21,15,.5);border-top:2px solid rgba(33,21,15,.12);padding-top:24px}
.foot.on-dark{color:rgba(255,248,238,.6);border-color:rgba(255,248,238,.18)}
.mark{display:inline-flex;align-items:center;gap:12px;font-family:Archivo,sans-serif;font-weight:900;font-size:28px;letter-spacing:-.03em;color:#21150F}
.logo-mark{width:40px;height:40px;flex:none}
.toplogo .mark{font-size:40px;gap:16px}.toplogo .logo-mark{width:58px;height:58px}
.top{align-items:center}
.on-dark .mark{color:#FFF8EE}.mark i{font-style:normal;color:#C23A48}
.problems{list-style:none;margin-top:64px;border-top:2px solid rgba(255,248,238,.2)}
.problems li{display:flex;gap:36px;padding:34px 0;border-bottom:2px solid rgba(255,248,238,.2)}
.problems span{font-family:'JetBrains Mono',monospace;font-size:24px;color:#F6C9C0;padding-top:8px}
.problems b{font-family:Archivo,sans-serif;font-weight:900;text-transform:uppercase;font-size:46px;letter-spacing:-.02em}
.problems p{margin-top:10px;font-size:28px;line-height:1.4;color:rgba(255,248,238,.75)}
.answer{margin-top:44px;font-family:'Instrument Serif',serif;font-style:italic;font-size:48px;color:#F6C9C0}
.split{display:grid;grid-template-columns:1fr 430px;gap:44px;padding:96px 88px 0}
.ticks{list-style:none;margin-top:52px}
.ticks li{font-size:29px;line-height:1.35;padding:22px 0;border-top:2px solid rgba(33,21,15,.12);color:rgba(33,21,15,.75)}
.ticks b{color:#6B0F1A;font-weight:700}
.phone{align-self:start;margin-top:10px;background:#21150F;border-radius:64px;padding:16px;box-shadow:0 60px 90px -40px rgba(33,21,15,.6)}
.screen{border-radius:50px;overflow:hidden;background:#FFF8EE}.screen img{display:block;width:100%}
.steps{list-style:none;display:grid;gap:0;margin-top:auto;margin-bottom:150px;border-top:2px solid rgba(255,248,238,.2)}
.steps li{display:grid;grid-template-columns:240px 1fr;column-gap:30px;padding:30px 0;border-bottom:2px solid rgba(255,248,238,.2)}
.steps span{grid-row:span 2;font-family:'JetBrains Mono',monospace;font-size:24px;letter-spacing:.14em;text-transform:uppercase;color:#F6C9C0;padding-top:8px}
.steps b{font-family:Archivo,sans-serif;font-weight:900;text-transform:uppercase;font-size:44px;letter-spacing:-.02em}
.steps p{margin-top:8px;font-size:27px;line-height:1.4;color:rgba(255,248,238,.75)}
.plans{display:grid;gap:14px;margin-top:42px}
.plan{border:2px solid rgba(33,21,15,.14);background:#fff;border-radius:8px;padding:24px 34px;display:grid;grid-template-columns:1fr 1fr;column-gap:30px}
.plan.hot{background:#6B0F1A;color:#FFF8EE;border-color:#6B0F1A}
.ph{grid-column:1;display:flex;align-items:center;gap:16px}
.ph b{font-family:Archivo,sans-serif;font-weight:900;text-transform:uppercase;font-size:36px}
.ph span{background:#FFF8EE;color:#6B0F1A;border-radius:4px;padding:6px 12px;font-family:'JetBrains Mono',monospace;font-size:15px;letter-spacing:.12em;text-transform:uppercase}
.for{grid-column:1;font-size:22px;opacity:.65;margin-top:4px}
.price{grid-column:1;font-family:Archivo,sans-serif;font-weight:900;font-size:66px;line-height:1;margin-top:14px}
.price small{font-family:'Inter Tight';font-weight:500;font-size:22px;opacity:.65;margin-left:10px}
.mo{grid-column:1;font-size:24px;margin-top:8px}
.plan ul{grid-column:2;grid-row:1/span 4;list-style:none;align-self:center}
.plan li{font-size:24px;padding:9px 0 9px 34px;position:relative}
.plan li::before{content:'✓';position:absolute;left:0;color:#6B0F1A;font-weight:700}
.plan.hot li::before{color:#F6C9C0}
.note{margin-top:22px;font-family:'JetBrains Mono',monospace;font-size:18px;letter-spacing:.12em;text-transform:uppercase;color:rgba(33,21,15,.55)}
.demo{display:grid;grid-template-columns:500px 1fr;gap:44px;margin-top:56px}
.qrcard{align-self:start;background:#FFF8EE;color:#21150F;border-radius:10px;padding:30px}
.qk{font-family:'JetBrains Mono',monospace;font-size:18px;letter-spacing:.14em;text-transform:uppercase;color:#6B0F1A;margin-bottom:18px}
.qr svg{display:block;width:100%;height:auto}
.cta .big{font-family:Archivo,sans-serif;font-weight:900;text-transform:uppercase;font-size:46px;line-height:.98;letter-spacing:-.02em}
.cta .small{margin-top:20px;font-size:25px;line-height:1.4;color:rgba(255,248,238,.78)}
.wa{margin-top:26px;font-family:Archivo,sans-serif;font-weight:800;font-size:34px}
.wa span{display:block;font-family:'JetBrains Mono',monospace;font-weight:400;font-size:17px;letter-spacing:.16em;text-transform:uppercase;color:#F6C9C0;margin-bottom:4px}
.wa.mail{font-size:27px}
.stats.light{border-color:rgba(255,248,238,.2)}.stats.light dd{color:#FFF8EE}.stats.light dt{color:rgba(255,248,238,.6)}
.siteqr{display:flex;align-items:center;gap:20px;margin-top:34px}
.qr.sm{width:130px;background:#FFF8EE;padding:8px;border-radius:6px}
.siteqr span{font-family:'JetBrains Mono',monospace;font-size:16px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,248,238,.7)}
`;

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Zaytable · Instagram posts</title><style>${css}</style></head><body>${posts.join('\n')}</body></html>`;
const out = join(here, 'posts.html');
writeFileSync(out, html);

const puppeteer = createRequire(join(process.env.PPTR_DIR || here, 'x.js'))('puppeteer-core');
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--allow-file-access-from-files'] });
const p = await b.newPage();
await p.setViewport({ width: 1200, height: 1400, deviceScaleFactor: 1 });
await p.goto(pathToFileURL(out).href, { waitUntil: 'networkidle0' });
await p.evaluate(() => document.fonts.ready);
const report = await p.evaluate(() =>
  [...document.querySelectorAll('.post')].map((s, i) => {
    const r = s.getBoundingClientRect();
    const foot = s.querySelector('.foot').getBoundingClientRect();
    const bad = [];
    s.querySelectorAll('h1,h2,p,li,.plan,.demo,.split,.phone').forEach((e) => {
      if (e.closest('.foot')) return;
      const q = e.getBoundingClientRect();
      if (q.right > r.right + 1 || q.bottom > r.bottom + 1) bad.push('out:' + e.textContent.slice(0, 24));
      else if (q.bottom > foot.top - 4 && q.top < foot.bottom && q.height) bad.push('foot:' + e.textContent.slice(0, 24));
    });
    return `post ${i + 1}: ${bad.length ? bad.join(' | ') : 'ok'}`;
  }),
);
console.log(report.join('\n'));
const els = await p.$$('.post');
for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: join(here, `post-${i + 1}.png`) });
await b.close();
