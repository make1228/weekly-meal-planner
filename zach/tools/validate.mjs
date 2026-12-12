// 檢查 Zach Choi 食譜資料：node zach/tools/validate.mjs
import {ZACH_DATA} from '../data/zach-data.js';
import {RECIPES,INGREDIENTS,generatePlan,aggregateShopping,getEligibleRecipes} from '../engine.js';
const fail=m=>{console.error('✗ '+m);process.exitCode=1;};
const ids=new Set(),codes=new Set(),ing=new Set(INGREDIENTS.map(i=>i.id));
if(new Set(INGREDIENTS.map(i=>i.id)).size!==INGREDIENTS.length)fail('食材 id 重複');
for(const r of ZACH_DATA.recipes){
 if(ids.has(r.id))fail('食譜 id 重複：'+r.id);ids.add(r.id);
 if(codes.has(r.code))fail('貼文代碼重複：'+r.code);codes.add(r.code);
 for(const k of ['title','titleEn','cuisine','protein','equipment','info','addedAt'])if(!r[k])fail(r.id+' 缺少 '+k);
 if(!['美式','義式','西式','亞洲'].includes(r.cuisine))fail(r.id+' 料理風格須為 美式／義式／西式／亞洲');
 if(!['low','rice','pasta'].includes(r.starch))fail(r.id+' starch 須為 low／rice／pasta');
 if(!(r.minutes>0)||!(r.servings>0))fail(r.id+' 時間或份量不正確');
 if(!r.steps?.length||!r.ingredientGroups?.length)fail(r.id+' 缺少步驟或原始食材表');
 for(const [id,q] of r.items){if(!ing.has(id))fail(r.id+' 使用未定義食材 '+id);if(!(q>0))fail(r.id+' 食材份量不正確 '+id);}
 if(r.starch==='rice'&&!r.items.some(([id])=>id==='rice'))fail(r.id+' 白飯餐需列 rice');
 if(r.starch==='pasta'&&!r.items.some(([id])=>id==='pasta'))fail(r.id+' 義大利麵餐需列 pasta');
}
for(const s of ZACH_DATA.skipped||[])if(codes.has(s.code))fail('同時在食譜與略過清單：'+s.code);
const weeks=new Set();
for(const u of ZACH_DATA.updates){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(u.weekOf)||new Date(u.weekOf+'T12:00:00Z').getUTCDay()!==1)fail('weekOf 須為週一：'+u.weekOf);
 if(weeks.has(u.weekOf))fail('同一週有兩筆更新：'+u.weekOf);weeks.add(u.weekOf);
 for(const id of u.added)if(!ids.has(id))fail('更新紀錄引用不存在的食譜：'+id);
}
const plan=generatePlan({});aggregateShopping(plan,[]);generatePlan({avoid:[]});
console.log(`✓ ${RECIPES.length} 道食譜、${INGREDIENTS.length} 種食材；預設條件可排 ${getEligibleRecipes({}).length} 道`);
