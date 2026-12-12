// 「▶ IG 影片」在看板內的影片視窗播放（Instagram 官方嵌入），不開新分頁。
const dialog=document.getElementById('video-dialog'),frame=document.getElementById('video-frame'),title=document.getElementById('video-dialog-title');
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function close(){if(dialog.open)dialog.close();}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-ig-code]');if(!button||!dialog)return;
 event.preventDefault();event.stopPropagation();
 const code=button.dataset.igCode;if(!/^[\w-]+$/.test(code))return;
 title.textContent=`${button.dataset.igTitle||'Zach Choi'}｜原影片`;
 frame.innerHTML=`<iframe src="https://www.instagram.com/reel/${esc(code)}/embed/" allowfullscreen allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" title="${esc(button.dataset.igTitle||'')} 的 Zach Choi 原影片"></iframe>`;
 dialog.showModal();
},true);
dialog?.querySelector('.video-close').addEventListener('click',close);
dialog?.addEventListener('close',()=>{frame.innerHTML='';});
