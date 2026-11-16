(() => {
  'use strict';
  const $=id=>document.getElementById(id),esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const demoFrame=$('homeDemoFrame');let demoSizeObserver;
  demoFrame.addEventListener('load',()=>{
    demoSizeObserver?.disconnect();
    const doc=demoFrame.contentDocument,content=doc?.querySelector('main');if(!content)return;
    const resize=()=>{const view=demoFrame.contentWindow,height=Math.ceil(content.getBoundingClientRect().bottom+view.scrollY+parseFloat(view.getComputedStyle(doc.body).paddingBottom||0));if(height>0&&Math.abs(height-demoFrame.clientHeight)>1)demoFrame.style.height=`${height}px`;};
    demoSizeObserver=new ResizeObserver(resize);demoSizeObserver.observe(content);resize();
  });
  $('reportEntry').onsubmit=event=>{event.preventDefault();const raw=$('homeReport').value.trim(),match=raw.match(/^([A-Za-z0-9]{16})$/)||raw.match(/^https?:\/\/([a-z]+\.)?warcraftlogs\.com\/reports\/([A-Za-z0-9]{16})(?:[/?#]|$)/i);if(!match){$('entryMessage').textContent='请输入 16 位 Report ID 或完整 WCL 链接。';return;}const code=match[2]||match[1],fight=raw.match(/(?:[?#&])fight=(\d+)/)?.[1],params=new URLSearchParams({report:code});if(fight)params.set('fight',fight);location.href='/single-fight?'+params;};
  fetch('/boss_catalog.json').then(r=>{if(!r.ok)throw Error('目录读取失败');return r.json();}).then(data=>{
    const render=()=>{ $('homeBossCatalog').innerHTML=data.versions.filter(v=>v.version===$('homeVersion').value).map(version=>(version.raids||[]).map(raid=>{const bosses=(raid.bosses||[]).filter(b=>b.supported&&b.homepageVisible!==false).sort((a,b)=>Number(a.order||0)-Number(b.order||0));if(!bosses.length)return '';return `<section class="boss-raid"><h3>${esc(version.version)}，${esc(raid.name)}</h3><div class="boss-grid">${bosses.map(b=>{const params=new URLSearchParams({version:version.version,raid:raid.key,boss:b.key}),image=b.previewImage,order=bosses.length>1?`，${esc(String(b.order||''))}`:'';return `<a class="boss-entry" href="/online?${esc(params)}">${image?`<img loading="lazy" src="/${esc(image)}" alt="">`:''}<div><small>${esc(raid.name)}${order}</small><strong>${esc(b.name)}</strong><span>选择日志与机制配置 →</span></div></a>`;}).join('')}</div></section>`;}).join('')).join('') || '<p>12.2 内容准备中，接入后将显示在这里。</p>'; }; $('homeVersion').onchange=render; render();
  }).catch(error=>$('homeBossCatalog').textContent=error.message);
  fetch('/assets/demos/manifest.json').then(r=>{if(!r.ok)throw Error('暂无已生成的样例');return r.json();}).then(data=>{
    const demos=(data.demos||[]).filter(d=>d.homepageVisible!==false);function select(index){$('homeDemoTabs').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',i===index));const demo=demos[index];$('homeDemoFrame').src=demo.page+'?'+new URLSearchParams({json:demo.json,tab:demo.tab,embed:'1'});}
    $('homeDemoTabs').innerHTML=demos.map(d=>`<button type="button">${esc(d.label)}</button>`).join('');$('homeDemoTabs').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>select(i));if(demos.length)select(0);
  }).catch(error=>{$('homeDemoTabs').textContent=error.message;$('homeDemoFrame').hidden=true;});
})();
