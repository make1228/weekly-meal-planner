import {RECIPES,ZACH_UPDATES,getMonday,addDays} from './engine.js';
// 「本週新增食譜」：資料來自 data/zach-data.js 的 updates，由每週排程寫入。
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=new Map(RECIPES.map(r=>[r.id,r]));
const md=date=>{const [,m,d]=date.split('-');return `${Number(m)}/${Number(d)}`;};
const range=weekOf=>`${md(weekOf)}–${md(addDays(weekOf,6))}`;
function recipeList(ids){
 const items=ids.map(id=>byId.get(id)).filter(Boolean);
 if(!items.length)return '';
 return '<ul class="zach-update-list">'+items.map(r=>`<li><span class="zach-update-title">${esc(r.title)}</span><span class="zach-update-en">${esc(r.titleEn||'')}</span><button type="button" class="ig-card-link" data-ig-code="${esc(r.source.code)}" data-ig-title="${esc(r.title)}">▶ IG 影片</button></li>`).join('')+'</ul>';
}
function entryBody(entry){
 if(entry.kind==='initial')return `<p>${esc(entry.note||'')}</p><details><summary>看全部 ${entry.added.length} 道</summary>${recipeList(entry.added)}</details>`;
 if(!entry.added.length)return `<p>這週 Zach Choi 沒有發布附完整份量的新食譜。${entry.note?esc(entry.note):''}</p>`;
 return `<p>新增 ${entry.added.length} 道，已加入食譜庫，下次產生菜單時就可能排到。${entry.note?esc(entry.note):''}</p>${recipeList(entry.added)}`;
}
export function renderZachUpdates(today=new Date().toISOString().slice(0,10)){
 const el=document.getElementById('zach-updates');if(!el)return;
 const thisWeek=getMonday(today),sorted=[...ZACH_UPDATES].sort((a,b)=>b.checkedAt.localeCompare(a.checkedAt));
 const current=sorted.find(u=>u.weekOf===thisWeek),latest=sorted[0];
 let html=`<div class="zach-updates-head"><p class="eyebrow">NEW FROM ZACH CHOI</p><h2 id="zach-updates-title">本週新增食譜 <span>${range(thisWeek)}</span></h2><p class="zach-updates-meta">共 ${RECIPES.length} 道食譜・每週自動檢查 Instagram${latest?`・上次檢查 ${md(latest.checkedAt)}`:''}</p></div>`;
 if(current)html+=entryBody(current);
 else html+=`<p>本週還沒檢查到新食譜。${latest?`最近一次（${range(latest.weekOf)}）：`:''}</p>${latest?entryBody(latest):''}`;
 const older=sorted.filter(u=>u!==current&&(current||u!==latest));
 if(older.length)html+=`<details class="zach-update-history"><summary>過去幾週的更新</summary>${older.map(u=>`<section><h3>${range(u.weekOf)}・${u.added.length?`新增 ${u.added.length} 道`:'沒有新食譜'}</h3>${u.kind==='initial'?`<p>${esc(u.note||'')}</p>`:recipeList(u.added)}</section>`).join('')}</details>`;
 el.innerHTML=html;
}
renderZachUpdates();
