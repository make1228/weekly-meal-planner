import {ZACH_DATA} from './data/zach-data.js';
// Zach Choi 版：食材目錄沿用原本好好吃飯（保留好市多／全聯對應），再加上 Zach Choi 食譜需要的新食材。
const BASE_INGREDIENTS = [

 ['chicken','去骨雞腿','g','肉類與海鮮'],['breast','雞胸肉','g','肉類與海鮮'],['beef','牛小排','g','肉類與海鮮'],['lamb','羊排','g','肉類與海鮮'],['pork','豬里肌','g','肉類與海鮮'],['salmon','鮭魚','g','肉類與海鮮'],['halibut','比目魚','g','肉類與海鮮'],['shrimp','去殼蝦仁','g','肉類與海鮮'],['tuna','鮪魚罐頭','罐','肉類與海鮮'],
 ['egg','雞蛋','顆','蛋與豆製品'],['tofu','板豆腐','g','蛋與豆製品'],['edamame','毛豆仁','g','蛋與豆製品'],
 ['broccoli','花椰菜','g','蔬菜與菇類'],['cabbage','高麗菜','g','蔬菜與菇類'],['spinach','菠菜','g','蔬菜與菇類'],['bokchoy','青江菜','g','蔬菜與菇類'],['mushroom','綜合菇','g','蔬菜與菇類'],['tomato','番茄','g','蔬菜與菇類'],['onion','洋蔥','g','蔬菜與菇類'],['carrot','紅蘿蔔','g','蔬菜與菇類'],['zucchini','櫛瓜','g','蔬菜與菇類'],['cucumber','小黃瓜','g','蔬菜與菇類'],['lettuce','生菜','g','蔬菜與菇類'],['garlic','蒜頭','g','蔬菜與菇類'],['ginger','薑','g','蔬菜與菇類'],['scallion','青蔥','g','蔬菜與菇類'],['lemon','檸檬','顆','蔬菜與菇類'],
 ['rice','熟白飯（可用即食飯）','g','主食與調理包'],['pasta','義大利麵（乾重）','g','主食與調理包'],['chicken-kit','雞肉調理包','份','主食與調理包'],['beef-kit','牛肉調理包','份','主食與調理包'],['pork-kit','豬肉調理包','份','主食與調理包'],['fish-kit','魚肉調理包','份','主食與調理包'],
 ['scallop','干貝','g','肉類與海鮮'],['clams','蛤蜊（帶殼、已吐沙）','g','肉類與海鮮'],['squid','透抽','g','肉類與海鮮'],['seabass','鱸魚片','g','肉類與海鮮'],
 ['asparagus','蘆筍','g','蔬菜與菇類'],['corn','玉米粒','g','蔬菜與菇類'],['potato','馬鈴薯','g','蔬菜與菇類'],['sweetpotato','地瓜','g','蔬菜與菇類'],['celery','芹菜','g','蔬菜與菇類'],
 ['cream','鮮奶油','ml','調味與其他'],['cheese','起司','g','調味與其他'],['parmesan','帕瑪森起司','g','調味與其他'],['mozzarella','莫札瑞拉起司','g','調味與其他'],['blue-cheese','藍紋起司','g','調味與其他'],['cheddar','切達起司','g','調味與其他'],
 ['pesto','羅勒青醬（含起司、堅果）','g','調味與其他'],['mentaiko','明太子','g','調味與其他'],['truffle','松露醬','g','調味與其他'],['mustard','芥末醬','g','調味與其他'],['honey','蜂蜜','g','調味與其他'],['rosemary','迷迭香','g','調味與其他'],['basil','羅勒','g','調味與其他'],['paprika','紅椒粉（甜椒）','g','調味與其他'],['curry','咖哩粉','g','調味與其他'],['cumin','孜然粉','g','調味與其他'],['yogurt','無糖優格','g','調味與其他'],
 ['oil','橄欖油','ml','調味與其他'],['soy','醬油','ml','調味與其他'],['salt','鹽','g','調味與其他'],['pepper','黑胡椒','g','調味與其他'],['milk','牛奶','ml','調味與其他'],['butter','奶油','g','調味與其他'],['sesame','白芝麻','g','調味與其他']
];
export const INGREDIENTS = [
 ...BASE_INGREDIENTS.map(([id,name,unit,category])=>({id,name,unit,category})),
 ...ZACH_DATA.ingredients.map(({id,name,unit,category})=>({id,name,unit,category}))
];
const ingredientMap = new Map(INGREDIENTS.map(x=>[x.id,x]));
export const ZACH_SOURCE_LABEL='Zach Choi（@zachchoi）Instagram 食譜';
export const zachPostUrl=code=>`https://www.instagram.com/zachchoi/reel/${code}/`;
// 每道食譜保留原貼文的份量：baseServings 是原食譜的人數，食材表依本餐人數等比例換算。
function zachRecipe(z){
 const ingredients=z.items.map(([ingredientId,quantity])=>{if(!ingredientMap.has(ingredientId))throw new Error(`${z.id} 使用未定義的食材：${ingredientId}`);return {ingredientId,quantity};});
 const prepMinutes=Math.max(5,Math.min(z.minutes-5,Math.round(z.minutes/3)));
 const preparation=[
  `原食譜為 ${z.servings} 人份（${z.info}）。上方食材表已換算成本餐人數；下方步驟中的用量是原食譜份量，請依同樣比例增減。`,
  ...z.ingredientGroups.map(g=>`${g.name}：${g.items.join('；')}`)
 ];
 const tips=[...(z.notes||[]),...(z.tag?[`注意時間：${z.tag}，未計入預估時間。`]:[]),'食材換算為公制約略值（1 cup ≈ 240 ml），炸油、鹽等請依實際鍋具與口味調整。'];
 return {id:z.id,title:z.title,titleEn:z.titleEn,cuisine:z.cuisine,protein:z.protein,minutes:z.minutes,equipment:z.equipment,starch:z.starch,tag:z.tag||'Zach Choi',
  source:{kind:'zach-choi',label:ZACH_SOURCE_LABEL,url:zachPostUrl(z.code),code:z.code},addedAt:z.addedAt,baseServings:z.servings,
  description:`${z.title}（${z.titleEn}），Zach Choi 食譜，預估 ${z.minutes} 分鐘。`,ingredients,steps:z.steps,
  details:{version:2,preparation,steps:z.steps,tips,timing:{prepMinutes,cookMinutes:z.minutes-prepMinutes,totalMinutes:z.minutes},ground:[],casserole:false,revisedAt:z.addedAt}};
}
export const RECIPES = ZACH_DATA.recipes.map(zachRecipe);
export const ZACH_UPDATES = ZACH_DATA.updates;
const recipeMap = new Map(RECIPES.map(x=>[x.id,x]));
export const recipeById = id => recipeMap.get(id);
const iso = d => d.toISOString().slice(0,10);
function parseDate(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))throw new Error('請選擇有效的開始日期。');
 const d=new Date(`${value}T12:00:00Z`); if(!Number.isFinite(d.getTime())||iso(d)!==value)throw new Error('請選擇有效的開始日期。'); return d;
}
export function addDays(value,n){const d=parseDate(value);d.setUTCDate(d.getUTCDate()+n);return iso(d);}
export function getMonday(value=iso(new Date())){const d=parseDate(value);d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return iso(d);}
export const DEFAULT_SETTINGS = {startDate:getMonday(),weekdayPeople:2,weekendPeople:2,weekdayChildren:0,weekendChildren:0,appetite:'normal',slots:['lunch','dinner'],maxMinutes:60,avoid:['青椒','茄子','酪梨','照燒','番茄','豬肉','雞肉調理包'],favorites:['美式'],riceMeals:2,pastaMeals:1,feedback:{},seed:0};
const round = n => Math.round((n+Number.EPSILON)*100)/100;
export function formatQty(value,unit='g'){const n=Number(value);if(!Number.isFinite(n))return '0';return String(round(n));}
function settingsWithDefaults(input={}){
 const s={...DEFAULT_SETTINGS,...input};
 s.startDate=getMonday(s.startDate);
 if(s.appetite===undefined)s.appetite='normal';
 appetiteFactor(s.appetite);
 for(const [key,label] of [['weekdayPeople','平日大人'],['weekendPeople','週末大人'],['weekdayChildren','平日小孩'],['weekendChildren','週末小孩']]){s[key]=Number(s[key]??0);if(!Number.isInteger(s[key])||s[key]<0||s[key]>12)throw new Error(`${label}請填入 0 至 12 的整數。`);}
 equivalentServings(s.weekdayPeople,s.weekdayChildren);equivalentServings(s.weekendPeople,s.weekendChildren);
 s.maxMinutes=Number(s.maxMinutes);if(!Number.isFinite(s.maxMinutes)||s.maxMinutes<5||s.maxMinutes>180)throw new Error('備餐時間請設定為 5 至 180 分鐘。');
 if(!Array.isArray(s.slots)||!s.slots.length||s.slots.some(x=>!['lunch','dinner'].includes(x)))throw new Error('請至少選擇午餐或晚餐。');
 s.slots=['lunch','dinner'].filter(x=>s.slots.includes(x));
 for(const key of ['riceMeals','pastaMeals']){s[key]=Number(s[key]);if(!Number.isInteger(s[key])||s[key]<0||s[key]>7*s.slots.length)throw new Error('每週主食餐數請填入有效的整數。');}
 if(s.riceMeals+s.pastaMeals>7*s.slots.length)throw new Error('白飯與義大利麵餐數合計不可超過本週總餐數。');
 if(!Array.isArray(s.avoid)||!Array.isArray(s.favorites))throw new Error('飲食偏好格式不正確，請重新設定。');
 s.avoid=s.avoid.map(x=>String(x).trim()).filter(Boolean);s.favorites=s.favorites.map(String);s.feedback=s.feedback&&typeof s.feedback==='object'?s.feedback:{};
 s.seed=Number.isFinite(Number(s.seed))?Number(s.seed):0;return s;
}
function inventoryMap(items=[]){
 if(!Array.isArray(items))throw new Error('庫存格式不正確。');
 const map=new Map();for(const row of items){if(!ingredientMap.has(row.ingredientId))throw new Error('庫存包含不支援的食材，請重新選擇。');const qty=Number(row.quantity);if(!Number.isFinite(qty)||qty<0||qty>1000000)throw new Error('庫存數量請填入 0 至 1,000,000 的有效數字。');map.set(row.ingredientId,round((map.get(row.ingredientId)||0)+qty));}return map;
}
function candidates(s){return RECIPES.filter(r=>r.protein!=="甜點"&&r.minutes<=s.maxMinutes&&!s.avoid.some(word=>[r.title,r.protein,...r.ingredients.map(i=>ingredientMap.get(i.ingredientId).name)].some(t=>t.includes(word))));}
export function getEligibleRecipes(input={}){return candidates(settingsWithDefaults(input));}
function hash(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function score(r,s,stock,used,previousProtein,position){
 let value=(hash(`${s.seed}|${s.startDate}|${position}|${r.id}`)%1000)/1000;
 value+=(s.favorites.includes(r.cuisine)?8:0)+(s.favorites.includes(r.protein)?8:0);
 const fb=s.feedback[r.id]||{};if(fb.liked===true)value+=10;if(fb.liked===false)value-=15;if(fb.slow===true)value-=4;
 if(r.protein===previousProtein)value-=7;
 value-=(used.get(r.id)||0)*18;
 for(const item of r.ingredients){const have=stock.get(item.ingredientId)||0;if(have>0)value+=Math.min(have/item.quantity,1)*2;}
 return value;
}
function choose(pool,s,stock,used,previousProtein,position,exclude){
 const options=pool.filter(r=>r.id!==exclude);if(!options.length)throw new Error('目前條件沒有可替換料理，請放寬備餐時間或忌口條件。');
 return options.map(r=>({r,value:score(r,s,stock,used,previousProtein,position)})).sort((a,b)=>b.value-a.value||a.r.id.localeCompare(b.r.id))[0].r;
}
export function generatePlan(input={},inventory=[],previousPlan){
 const s=settingsWithDefaults(input),stock=inventoryMap(inventory),pool=candidates(s),total=s.slots.length*7;
 if(!pool.length)throw new Error('找不到符合條件的料理，請增加備餐時間或調整忌口食材。');
 const starches=Array(total).fill('low');
 // Spread planned starch meals across the week rather than clustering them.
 const wanted=[...Array(s.riceMeals).fill('rice'),...Array(s.pastaMeals).fill('pasta')];
 for(let i=0;i<wanted.length;i++){const index=Math.floor((i+0.5)*total/wanted.length);starches[index]=wanted[i];}
 for(const type of new Set(starches)){if(!pool.some(r=>r.starch===type))throw new Error(`目前條件沒有${type==='rice'?'白飯餐':type==='pasta'?'義大利麵':'一般主餐'}料理，請調整餐數、忌口或備餐時間。`);}
 const used=new Map(),days=[];let previousProtein='',position=0;
 const previousMeals=new Map((previousPlan?.days||[]).flatMap(d=>d.meals||[]).map(m=>[m.key,m.recipeId]));
 for(let day=0;day<7;day++){
  const date=addDays(s.startDate,day),meals=[];
  for(const slot of s.slots){
   const key=`${date}-${slot}`,type=starches[position],category=pool.filter(r=>r.starch===type);
   const previous=previousMeals.get(key);
   const r=choose(category,s,stock,used,previousProtein,position,category.length>1?previous:undefined);
   const adults=day>=5?s.weekendPeople:s.weekdayPeople,children=day>=5?s.weekendChildren:s.weekdayChildren;
   const meal={key,date,slot,recipeId:r.id,servings:equivalentServings(adults,children)};
   if(children>0){meal.adults=adults;meal.children=children;}if(s.appetite==='small')meal.portionFactor=0.7;
   meals.push(meal);used.set(r.id,(used.get(r.id)||0)+1);previousProtein=r.protein;
   for(const item of r.ingredients)stock.set(item.ingredientId,Math.max(0,(stock.get(item.ingredientId)||0)-mealIngredientQuantity(meal,item)));
   position++;
  }
  days.push({date,weekday:day+1,dayLabel:['週一','週二','週三','週四','週五','週六','週日'][day],meals});
 }
 return {startDate:s.startDate,days,generatedAt:new Date().toISOString()};
}
function validatePlan(plan){
 if(!plan||!Array.isArray(plan.days))throw new Error('菜單資料格式不正確，請重新產生菜單。');
 const keys=new Set();for(const day of plan.days){if(!Array.isArray(day.meals))throw new Error('菜單資料格式不正確。');for(const meal of day.meals){if(!recipeMap.has(meal.recipeId)||!Number.isFinite(Number(meal.servings))||Number(meal.servings)<=0||keys.has(meal.key))throw new Error('菜單含有無效的料理或份量，請重新產生。');mealDiners(meal);mealPortionFactor(meal);if(meal.cooked!==undefined&&typeof meal.cooked!=='boolean')throw new Error('菜單中的已煮好狀態不正確，請重新設定。');keys.add(meal.key);}}
 return plan.days.flatMap(d=>d.meals);
}
function appetiteFactor(appetite){
 if(!['normal','small'].includes(appetite))throw new Error('請選擇普通食量或小食量。');
 return appetite==='small'?0.7:1;
}
// Servings store adult equivalents; actual headcounts are retained separately
// when children are present. Appetite applies later to ingredient demand only.
export function equivalentServings(adults,children=0){
 if(![adults,children].every(value=>Number.isInteger(value)&&value>=0&&value<=12))throw new Error('大人與小孩人數請填入 0 至 12 的整數。');
 if(adults+children<1)throw new Error('平日與週末都至少需要 1 位大人或小孩。');
 return round(adults+children*0.7);
}
export function mealDiners(meal){
 const servings=Number(meal?.servings),hasAdults=Object.prototype.hasOwnProperty.call(meal||{},'adults'),hasChildren=Object.prototype.hasOwnProperty.call(meal||{},'children');
 if(!Number.isFinite(servings)||servings<=0)throw new Error('餐點份量不正確。');
 if(!hasAdults&&!hasChildren)return {adults:servings,children:0};
 if(!hasAdults||!hasChildren||Math.abs(equivalentServings(meal.adults,meal.children)-servings)>1e-9)throw new Error('餐點的大人、小孩人數與份量不一致。');
 return {adults:meal.adults,children:meal.children};
}
// Keep the number of diners distinct from the ingredient portion multiplier.
export function mealPortionFactor(meal){
 const factor=meal?.portionFactor;
 if(factor===undefined)return 1;
 if(factor!==1&&factor!==0.7)throw new Error('餐點食量比例不正確，請選擇普通食量或小食量。');
 return factor;
}
export function mealIngredientQuantity(meal,item){
 const r=recipeMap.get(meal?.recipeId),servings=Number(meal?.servings);
 if(!r||!Number.isFinite(servings)||servings<=0||!item||!ingredientMap.has(item.ingredientId)||!Number.isFinite(item.quantity)||item.quantity<=0)throw new Error('餐點食材或份量不正確。');
 mealDiners(meal);
 // Do not round each meal: shared ingredients must merge before final rounding.
 return item.quantity*servings/r.baseServings*mealPortionFactor(meal);
}
export function setPlanAppetite(plan,appetite){
 const factor=appetiteFactor(appetite);validatePlan(plan);
 return {...plan,days:plan.days.map(day=>({...day,meals:day.meals.map(meal=>{
  const next={...meal};if(factor===1)delete next.portionFactor;else next.portionFactor=factor;return next;
 })}))};
}
export function setPlanDiners(plan,settings){
 const s=settingsWithDefaults(settings),factor=appetiteFactor(s.appetite);validatePlan(plan);
 return {...plan,days:plan.days.map((day,index)=>{
  const weekend=index>=5,adults=weekend?s.weekendPeople:s.weekdayPeople,children=weekend?s.weekendChildren:s.weekdayChildren;
  return {...day,meals:day.meals.map(meal=>{
   const next={...meal,servings:equivalentServings(adults,children)};
   if(children>0){next.adults=adults;next.children=children;}else{delete next.adults;delete next.children;}
   if(factor===1)delete next.portionFactor;else next.portionFactor=factor;
   return next;
  })};
 })};
}
export function setMealCooked(plan,mealKey,cookedBoolean){
 if(typeof cookedBoolean!=='boolean')throw new Error('已煮好狀態必須是勾選或取消勾選。');
 const meals=validatePlan(plan);
 if(!meals.some(m=>m.key===mealKey))throw new Error('找不到要標記的餐點。');
 return {...plan,days:plan.days.map(d=>d.meals.some(m=>m.key===mealKey)?{...d,meals:d.meals.map(m=>m.key===mealKey?{...m,cooked:cookedBoolean}:m)}:d)};
}
function replacementContext(plan,mealKey,input,inventory){
 const s=settingsWithDefaults(input),stock=inventoryMap(inventory),meals=validatePlan(plan),target=meals.find(m=>m.key===mealKey);
 if(!target)throw new Error('找不到要替換的餐點。');
 if(target.cooked===true)throw new Error('這餐已標記煮好，請先取消「已煮好」再更換料理。');
 const current=recipeMap.get(target.recipeId),pool=candidates(s).filter(r=>r.starch===current.starch&&r.id!==current.id);
 const used=new Map();for(const meal of meals){if(meal.key!==mealKey)used.set(meal.recipeId,(used.get(meal.recipeId)||0)+1);}
 const index=meals.indexOf(target),previousProtein=index?recipeMap.get(meals[index-1].recipeId).protein:'';
 const options=pool.map(r=>({r,value:score(r,s,stock,used,previousProtein,index)})).sort((a,b)=>b.value-a.value||a.r.id.localeCompare(b.r.id)).map(x=>x.r);
 return {target,options};
}
// List every valid alternative, including dishes already planned on another day.
// Preference scores influence order, never the number of choices offered.
export function getReplacementOptions(plan,mealKey,input={},inventory=[]){
 return replacementContext(plan,mealKey,input,inventory).options;
}
export function replaceMeal(plan,mealKey,input={},inventory=[],selectedRecipeId,allowedRecipeIds){
 const {target,options:eligibleOptions}=replacementContext(plan,mealKey,input,inventory);
 let options=eligibleOptions;
 if(allowedRecipeIds!==undefined){
  if(!Array.isArray(allowedRecipeIds)||allowedRecipeIds.some(id=>typeof id!=='string'))throw new Error('候選料理篩選格式不正確，請重新選擇。');
  const allowed=new Set(allowedRecipeIds);
  options=options.filter(r=>allowed.has(r.id));
  if(!options.length)throw new Error('目前篩選沒有可替換料理，請調整搜尋或料理篩選。');
 }
 if(!options.length)throw new Error('目前條件沒有同類型的替換料理，請放寬備餐時間或忌口條件。');
 const eligibleIds=new Set([target.recipeId,...options.map(r=>r.id)]);
 let history=[...new Set([...(Array.isArray(target.replacementHistory)?target.replacementHistory.filter(id=>typeof id==='string'&&eligibleIds.has(id)):[]),target.recipeId])];
 let replacement;
 if(selectedRecipeId!==undefined){
  replacement=options.find(r=>r.id===selectedRecipeId);
  if(!replacement)throw new Error('這道料理目前不可替換，請從符合條件的候選料理中選擇。');
 }else{
  // A high preference score must not make quick-swap bounce between two dishes.
  // Finish a complete cycle of eligible dishes before returning to earlier ones.
  let unseen=options.filter(r=>!history.includes(r.id));
  if(!unseen.length){history=[target.recipeId];unseen=options;}
  replacement=unseen[0];
 }
 history=[...new Set([...history,replacement.id])];
 return {...plan,days:plan.days.map(d=>({...d,meals:d.meals.map(m=>m.key===mealKey?{...m,recipeId:replacement.id,replacementHistory:history}:{...m})})),generatedAt:new Date().toISOString()};
}
export function aggregateShopping(plan,inventory=[]){
 const stock=inventoryMap(inventory),totals=new Map();
 for(const meal of validatePlan(plan)){if(meal.cooked===true)continue;const r=recipeMap.get(meal.recipeId);for(const item of r.ingredients){let row=totals.get(item.ingredientId);if(!row){const i=ingredientMap.get(item.ingredientId);row={ingredientId:i.id,name:i.name,unit:i.unit,category:i.category,required:0,stock:stock.get(i.id)||0,usedStock:0,toBuy:0,mealKeys:[]};totals.set(i.id,row);}row.required+=mealIngredientQuantity(meal,item);row.mealKeys.push(meal.key);}}
 const order=[...new Set(INGREDIENTS.map(i=>i.category))];
 return [...totals.values()].map(row=>{row.required=round(row.required);row.usedStock=round(Math.min(row.required,row.stock));row.toBuy=round(Math.max(0,row.required-row.usedStock));return row;}).sort((a,b)=>order.indexOf(a.category)-order.indexOf(b.category)||a.name.localeCompare(b.name,'zh-Hant'));
}
