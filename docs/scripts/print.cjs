const {chromium}=require("playwright"),fs=require("node:fs"),p=require("node:path"),{pathToFileURL}=require("node:url");
const root=p.resolve(__dirname,'..');
const get=n=>fs.readFileSync(p.resolve(root,n),'utf8').trim();
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true,args:['--disable-background-networking','--disable-sync','--no-first-run']});
 try {
 const page=await browser.newPage({viewport:{width:1120,height:1200},offline:true});
 await page.goto(pathToFileURL(p.join(root,'index.html')).href);
 const book=JSON.parse(get('book.json')),manifest=JSON.parse(get('manifest.json'));
 const materials=['06-影片资料.txt','07-放映顺序.csv','08-海报校样.png'].map(f=>f.endsWith('.png')?get('assets/poster.svg'):get('practice/'+f));
 const report=await page.evaluate(async({book,manifest,materials,style})=>{
  const $=s=>document.querySelector(s),el=(name,c,html='')=>{let t=document.createElement(name);t.className=c;t.innerHTML=html;return t};
  const icon=$('.cover-icon').src,chapters=[...document.querySelectorAll('article.chapter')],answers=[...document.querySelectorAll('details')].map(t=>t.innerHTML.replaceAll('summary>','h3>'));
  const intro=$('.front > p:nth-of-type(2)').outerHTML;
  document.head.querySelector('style').textContent=style;document.body.replaceChildren();
  const pn=n=>String(n).padStart(2,'0');
  let num=0;
  function sheet(kind,tag){
   num++;const s=el('section','paper '+kind);
   if(num!==1)s.innerHTML=`<div class="running"><b>Kimi　使用说明黑皮书</b><span>${tag}</span></div><footer><a href="#toc">返回目录</a><span>KIMI　 /　 实用手册　　1.0</span><b>${pn(num)}</b></footer>`;
   document.body.append(s);return s;
  }
  const cv=sheet('cover');
  cv.innerHTML=`<div class="cap"><span>实用手册　/　FIELD GUIDE</span><b>01</b></div><img alt="" src="${icon}"><h1>Kimi<br><strong>使用说明黑皮书</strong></h1><p>从一张片单到一场短片节</p>
  <svg width="660" height="270" viewBox="0 0 660 270"><rect x="1" y="1" width="658" height="268" rx="22" fill="#232326" stroke="#645742" stroke-width="2"/>
<path d="M22 20H639M22 250H639" stroke="#897147" stroke-width="7" stroke-dasharray="13 10"/>
<path d="M210 140L627 37V232L210 164Z" fill="#53462e"/><path d="M210 145L627 66V192L210 160Z" fill="#84683f"/>
<circle cx="516" cy="115" r="54" fill="#ffcf75"/><path d="M371 163v-18h26v-13h18v21h21v-41h23v39h17v-17h12v27h48v-36h18v13h18V91h18v53h13v-23h24v55H371" fill="#40393a"/>
<path d="M300 162Q469 133 627 161V225H300Z" fill="#252427"/><path d="M300 162Q469 133 627 161" stroke="#ffde94" stroke-width="5" fill="none"/>
<path d="M331 197A50 35 0 0 1 431 197M449 197A65 44 0 0 1 579 197M592 197Q595 171 627 171V197" fill="#d39850"/>
<path d="M321 198H627M371 207h60m11 0h133m-105 10h73m-55 9h25m-165-10h46m184-9h25" stroke="#f8c566" stroke-width="4" stroke-linecap="round"/>
<path d="M109 184L75 228M148 184L182 228M129 184V228" stroke="#c8964e" stroke-width="9"/>
<rect x="54" y="117" width="137" height="74" rx="11" fill="#ffdd97"/><path d="M184 139L219 126V176L184 162Z" fill="#ffd37d"/><rect x="63" y="127" width="114" height="53" rx="7" fill="#302d2b"/>
<path d="M77 142h54m-54 11h54m-54 11h54" stroke="#ffd37d" stroke-width="4"/><circle cx="158" cy="153" r="8" fill="#ffce6d"/><g transform="translate(83 80) scale(0.8837209302325582)"><circle r="42" fill="#edb660" stroke="#ffe7ab" stroke-width="2"/><circle r="6" fill="#1b1a1c"/><circle r="9" cx="0" cy="-25" transform="rotate(0)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(60)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(120)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(180)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(240)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(300)" fill="#252326"/></g><g transform="translate(168 76) scale(1)"><circle r="42" fill="#edb660" stroke="#ffe7ab" stroke-width="2"/><circle r="6" fill="#1b1a1c"/><circle r="9" cx="0" cy="-25" transform="rotate(0)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(60)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(120)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(180)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(240)" fill="#252326"/><circle r="9" cx="0" cy="-25" transform="rotate(300)" fill="#252326"/></g>
<path transform="translate(276 70) scale(1.6)" fill="#ffce71" d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10"/><path transform="translate(340 95) scale(0.8)" fill="#ffce71" d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10"/><path transform="translate(373 46) scale(0.7)" fill="#ffce71" d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10"/><path transform="translate(580 60) scale(1.1)" fill="#ffce71" d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10"/><path transform="translate(243 210) scale(0.7)" fill="#ffce71" d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10"/><path transform="translate(421 73) scale(1.2)" fill="#ffce71" d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10"/></svg>
  <div class="cstat"><span>20 篇图文指南</span><span>${manifest.prompts} 段指令示例</span><span>3 组实操练习与答案</span></div><div class="cbot"><span>网页版　/　App　/　Kimi Work</span><span>${book.checkedAt}　 /　 1.0 版</span></div>`;
  const toc=sheet('toc','阅读导航　／　CONTENTS');toc.id='toc';
  toc.insertAdjacentHTML('beforeend','<h2>今天想完成哪件事？</h2><p>第一次使用，从第 1 篇开始。想动手试一试，直接翻到第 6 篇写一段影片短介。<br>第 6 至 8 篇的材料和答案见书末，也可在配套离线网页里下载练习文件。</p>');
  const grid=el('div','tocgrid');toc.append(grid);
  for(let g=0;g<4;g++){
   const d=el('div','part',`<h3>${'一二三四'[g]}　${book.chapters[g*5].group}</h3>`);
   for(let a=g*5;a<g*5+5;a++)d.insertAdjacentHTML('beforeend',`<a href="#task-${a+1}"><span>${pn(a+1)}</span>${book.chapters[a].title}<b>${pn(a*2+3)}</b></a>`);
   grid.append(d);
  }
  toc.insertAdjacentHTML('beforeend','<div class="apps"><a href="#exercises">练习原件　43</a><a href="#answers">核对答案　44</a></div><aside>'+intro+'</aside>');
  let stats=[];
  for (let i=0;i<chapters.length;i++){
    const article=chapters[i],c=book.chapters[i],n=pn(i+1);
    article.querySelectorAll('.chapter-kicker,h2,.dek,.copy,.extra,.next,figcaption').forEach(a=>a.remove());
    for(const f of article.querySelectorAll('figure')){
     let img=f.querySelector('img');img.loading='eager';f.replaceChildren(img);
    }
    article.querySelectorAll('.prompt-label span').forEach(t=>t.textContent=t.closest('.example')?t.textContent:'练习指令');
    const blocks=[...article.children],first=sheet('inside',c.group),second=sheet('inside',n+'　/　'+c.title);
    first.id='task-'+(i+1);
    const head1=`<div class="head"><b>${n}</b><div><h2>${c.title}</h2><span>${c.subtitle}</span></div></div>`;
    const head2=`<div class="continued">${c.title}　/　续</div>`;
    let a=el('div','copyarea',head1),b=el('div','copyarea',head2);first.append(a);second.append(b);
    let best;
    for(const pts of [18,17.5,17,16.5,16,15.5,15,14.5,14]){
     a.style.fontSize=b.style.fontSize=pts+'px';
     for(let j=2;j<=blocks.length-3;j++){
      if(blocks[j-1].tagName==='H3'||blocks[j].tagName==='UL'||blocks[j].textContent==='官方参考') continue;
      a.replaceChildren(a.firstElementChild,...blocks.slice(0,j));b.replaceChildren(b.firstElementChild,...blocks.slice(j));
      const h1=a.offsetHeight,h2=b.offsetHeight,max=Math.max(h1,h2);
      if(max>897)continue;
      const score=Math.abs(h1-h2)+(blocks[j].tagName==='H3'?0:104)+(blocks[j].classList.contains('prompt')?45:0)+(897-max)*.08;
      if(!best||best.score>score)best={j,pts,score,h1,h2};
     }
     if(best)break;
    }
    if(!best)throw Error('No printable layout for '+n);
    a.style.fontSize=b.style.fontSize=best.pts+'px';
    a.replaceChildren(a.firstElementChild,...blocks.slice(0,best.j));b.replaceChildren(b.firstElementChild,...blocks.slice(best.j));
    stats.push([n,best.pts,a.offsetHeight,b.offsetHeight]);
  }
  const ex=sheet('extraP','附录　／　练习原件');ex.id='exercises';
  ex.insertAdjacentHTML('beforeend','<h2>三份可以直接用的材料</h2><p>请从<a href="https://paul090515.github.io/kimi-blackbook/#practice">配套网页</a>下载练习文件。也可以复制记录与表格，截取下方海报校样。<br>三组练习可以分别完成，原始数据和活动均为虚构。先独立完成，再翻页核对答案。</p>');
  for(const [k,name] of ['06-影片资料.txt','07-放映顺序.csv','08-海报校样.png'].entries()){
   if(k===2){ex.append(el('h3','',name),el('div','proof',materials[k]));continue}
   const pre=el('pre','raw');pre.textContent=materials[k];ex.append(el('h3','',name),pre);
  }
  const sol=sheet('extraP solution','附录　／　核对答案');sol.id='answers';
  sol.insertAdjacentHTML('beforeend','<h2>做完后，拿这页对一遍</h2>'+answers.join('')+'<aside><b>关于本书</b><p>本书为独立编写的教学资料。图解为原创示意，产品名称用于说明操作。章节末尾可点击查阅官方说明。示例均为模拟数据，使用真实账号时请先核对权限和费用。</p></aside>');
  await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));
  const bad=[];
  for(const [i,s] of [...document.querySelectorAll('.paper')].entries()){
    const outside=[...s.children].filter(el=>!['FOOTER'].includes(el.tagName)&&el.getBoundingClientRect().bottom-s.getBoundingClientRect().top>(i===0?1044:1014));
    if(s.scrollWidth>s.clientWidth+1||outside.length)bad.push([i+1,...outside.map(el=>el.className+' '+el.offsetHeight)]);
  }
  return {stats,bad,pages:num,images:document.images.length};
 },{book,manifest,materials,style:get('scripts/print.css')});
 console.log(JSON.stringify(report));if(report.bad.length)throw Error('Print overflow');
 await page.pdf({path:p.join(root,'Kimi使用说明黑皮书.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true,outline:true,margin:{top:'0',left:'0',right:'0',bottom:'0'}});
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
