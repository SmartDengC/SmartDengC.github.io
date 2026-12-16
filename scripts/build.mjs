import {readFileSync, writeFileSync, existsSync} from 'node:fs'

const articles = JSON.parse(readFileSync('selected.json','utf8'))
const html = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const github = 'https://github.com/SmartDengC/'
const urls = {
  k:'https://k.dio.qzz.io/', s:'https://s.dio.qzz.io/', i:'https://i.dio.qzz.io/',
  mew:'http://132.232.242.223:8010/', mewCode:'https://gitee.com/jet5devil/SuperMew',
  stock:'http://132.232.242.223:8090/login', front:github+'stock-exchange-reviews', back:github+'trading-cloud',
  os:'https://ai.vdcc.cn:8443/', osCode:github+'dengcong-os',
  freq:'http://127.0.0.1:8080/', docs:'https://www.freqtrade.io/en/latest/', repo:github+'SmartDengC.github.io',
  chat:'./chat.html'
}
function page(en) {
  const t = (zh,english) => en ? english : zh
  const nav = {index:t('索引','Index'), selected:t('精选','Selected'), work:t('作品','Work')}
  const link = ([id,label,hint]) => {
    const href = urls[id] + (id==='chat' && en ? '?lang=en' : '')
    return `<a href="${href}"${id==='chat'?'':' target="_blank" rel="noopener noreferrer"'}>${label}<span aria-hidden="true"> ↗</span>${hint?` <small>${hint}</small>`:''}</a>`
  }
  const project = [
    ['SuperMew', t('个人知识库','Knowledge base'),
     t('记得读过一句话，却想不起在哪儿读的。我把散落的资料放进 SuperMew，试着用还记得的几个词，找回当时那一页。','Sometimes I remember a sentence but forget where I read it. I put my notes in SuperMew so I can find the page again with the few words I still remember.'),
     [['mewCode',t('源码','Source')]]],
    ['StockReview', t('市场日记','Market journal'),
     t('每天收盘后，行情都有记录，我自己的操作却容易忘。于是我做了一本市场日记，把两件事放在一起，留给以后的自己复盘。','The market leaves a record at the end of every trading day. My own decisions are easier to forget. I built a journal to keep the two side by side.'),
     [['front',t('前端','Frontend')],['back',t('后端','Backend')]]],
    ['DengCong OS', t('个人认知系统','Decision log'),
     t('知道结果以后，很难再想起当初为什么那样判断。我想在做决定的那一刻写下理由，等事情有了下文，再回来看看自己漏掉了什么。','Once I know how things turned out, it’s hard to remember why I made a choice. I want to write down my reasons at the time, then come back to see what I missed.'),
     [['osCode',t('源码','Source')]]]
  ]
  const topics = [['k',t('技术知识库','Engineering')],['s',t('研究手记','Research')],['i',t('生活记录','Life')]]
  const tools = [
    [['mew',t('RAG 知识库','SuperMew'),'HTTP'],
     t('用记得的几个词，找回读过的那一页。','Find a page you read with just the words you remember.'),project[0][3]],
    [['stock',t('市场研究终端','StockReview'),t('HTTP 登录','HTTP login')],
     t('对照当天行情，复盘自己的每笔操作。','Review each trade alongside the day’s market moves.'),project[1][3]],
    [['os',t('个人认知系统','DengCong OS')],
     t('记下做决定时的理由，回头检验当初的判断。','Record why you made a decision and revisit it later.'),project[2][3]],
    [['freq','FreqtradeUI',t('仅本机','Local only')],
     t('查看交易机器人的持仓和交易记录。','Check your trading bot’s positions and trade history.'),[['docs',t('文档','Docs')]]],
    [['chat',t('知识库问答','Ask my library')],
     t('直接提问，从我的文章和笔记里找答案。','Ask a question and find answers in my articles and notes.'),[['repo',t('主页源码','Site source')]]]
  ].map(([entry,summary,links]) => `<li class="tool">
    <div class="entry">${link(entry)}</div>
    <p>${summary}</p>
    <div class="links">${links.map(link).join(' ')}</div>
  </li>`).join('\n')
  const picks = articles.map(a => `<a class="pick" href="${html(a.url)}" target="_blank" rel="noopener noreferrer">
    <div><h3>${html(en?a.enTitle:a.title.replace(/^导航｜/,''))}</h3>
    <p>${html(en?a.enNote:a.note)}${en?' <small>Read in Chinese ↗</small>':''}</p></div><time>${html(a.year)}</time></a>`).join('\n')
  const works = project.map(([name,subtitle,body,links],i) => `<article>
    <div class="label"><i>0${i+1}</i> ${subtitle}</div><h3>${name}</h3>
    <p>${body}</p><div class="links">${links.map(link).join(' ')}</div></article>`).join('\n')
  const heading = (zh,english) => `<h2>${t(zh,english)}${en?'':` <span lang="en" aria-hidden="true">${english}</span>`}</h2>`
  const file = t('index.html','en.html')
  const title = t('邓聪 · 文字与作品','Deng Cong · Writing & Work')
  const description = t('邓聪的个人主页。旧信、市场日记，还有我给自己写的几个程序。','Letters, market notes, and software I built for myself.')
  return `<!doctype html>
<html lang="${t('zh-CN','en')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<link rel="canonical" href="https://dengcong.com/${en?file:''}">
<link rel="alternate" hreflang="zh-CN" href="https://dengcong.com/">
<link rel="alternate" hreflang="en" href="https://dengcong.com/en.html">
<link rel="icon" href="mark.svg">
<link rel="stylesheet" href="theme.css">
<link rel="stylesheet" href="paper.css">
<script src="paper.js" defer></script>
</head>
<body id="top">
<header><div class="wrap">
<div class="bar"><a class="name" href="#top">邓聪 <em>Deng Cong</em></a>
<nav>${Object.entries(nav).map(([id,name])=>id==='selected'&&!picks?'':`<a href="#${id}">${name}</a>`).join('')}
<button id="ask" aria-haspopup="dialog">${t('问答','Ask')}</button>
<a id="language" href="./${en?'index':'en'}.html" hreflang="${en?'zh':'en'}" aria-label="${t('English','中文')}">${en?'中 / <b>EN</b>':'<b>中</b> / EN'}</a>
<button id="theme" aria-label="${t('切换深浅色','Toggle dark mode')}">◐</button></nav></div>
<div class="preface">
<h1>${t('你好，我是邓聪。','Hello, I’m Deng Cong.')}</h1>
<p>${t('如果自己做出来一点东西，<br>在往后的时间里，能够回忆，<br>那也是甜的。','There’s a sweetness to making something and, years later, being able to look back on it.')}</p>
<a class="credit" href="https://k.dio.qzz.io/self/hup3y0ye/">${t('关于自己','About me · in Chinese')} <span aria-hidden="true">↗</span></a>
</div>
</div></header>
<main class="wrap">
<section id="index">
${heading('完整索引','Index')}
<div class="topics">${topics.map(link).join(' ')}</div>
<h3>${t('项目与工具','Projects &amp; tools')}</h3>
<ul>${tools}</ul>
</section>
${picks?`<section id="selected">${heading('近期精选','Selected')}${picks}</section>`:''}
${existsSync('photo.jpg')?`<figure><img src="photo.jpg" loading="lazy" alt="${t('邓聪的摄影作品','Photograph by Deng Cong')}"></figure>`:''}
<section id="work">${heading('代表作品','Work')}<div class="works">${works}</div></section>
</main>
<footer class="wrap">© Deng Cong <a href="#top">${t('回到页首','Back to top')} ↑</a></footer>
<dialog aria-label="${t('知识库问答','Ask my library')}">
<form method="dialog"><strong>${t('知识库问答','Ask my library')}</strong><button>${t('关闭','Close')} ×</button></form>
<iframe title="${t('知识库问答','Ask my library')}"></iframe>
</dialog>
</body></html>\n`
}
for(const english of [false,true]) writeFileSync(english?'en.html':'index.html',page(english))
