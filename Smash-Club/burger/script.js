// Category, price in EGP, names [AR, EN], ingredients [AR, EN].
// Each photo uses the item's zero-based position in this list.
const items = [
  [1,185,['دابل سماش','Double Smash'],['قطعتان من اللحم البقري، شيدر ذائبة، بصل مكرمل ومخلل.','Two smashed beef patties, melted cheddar, caramelized onions and pickles.']],
  [1,135,['كلاسيك تشيز','Classic Cheese'],['لحم بقري، شيدر، خس وطماطم مع صوص سماش.','Beef, cheddar, lettuce, tomato and Smash sauce.']],
  [1,165,['باربكيو كرانش','BBQ Crunch'],['لحم بقري، حلقات بصل مقرمشة وصوص باربكيو مدخن.','Beef, crisp onion rings and smoky barbecue sauce.']],
  [2,145,['تشيكن فاير','Chicken Fire'],['دجاج مقرمش، كول سلو وصوص الفلفل الحار.','Crispy chicken, slaw and hot pepper sauce.']],
  [1,175,['ماشروم سويس','Mushroom Swiss'],['لحم بقري، مشروم سوتيه وجبنة سويسرية.','Beef, sautéed mushrooms and Swiss cheese.']],
  [1,155,['هالبينو سماش','Jalapeño Smash'],['لحم بقري، شيدر وشرائح هالبينو حارة.','Beef, cheddar and spicy jalapeño slices.']],
  [3,45,['بطاطس مقلية','French Fries'],['بطاطس ذهبية مقرمشة برشة ملح البحر.','Golden crisp fries finished with sea salt.']],
  [3,55,['حلقات البصل','Onion Rings'],['حلقات بصل بطبقة مقرمشة متبلة.','Sweet onion rings in a crunchy seasoned coating.']],
  [4,50,['ليمون بالنعناع','Mint Lemonade'],['ليمون طازج، أوراق نعناع وثلج مجروش.','Fresh lime, mint leaves and crushed ice.']]
];
const categories = [['الكل','All'],['برجر لحم','Beef'],['دجاج','Chicken'],['جانبيات','Sides'],['مشروبات','Drinks']];
const $ = selector => document.querySelector(selector);
const search = $('#search'), modal = $('dialog');
let lang = 0, category = 0;
const t = (ar,en) => lang ? en : ar;
const price = value => value + t(' ج.م',' EGP');
const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065fـ]/g,'').replace(/ة/g,'ه').trim();

function details(i, expanded=false) {
  const [,cost,name,desc] = items[i];
  return `<img src="images/${i}.webp" alt=""><span class="info">
    <span class="row"><b ${expanded?'id="dish"':''}>${name[lang]}</b><em>${price(cost)}</em></span>
    <span class="desc">${desc[lang]}</span></span>`;
}
function show(i) {
  $('article').innerHTML = details(i,true);
  modal.showModal();
}
function render() {
  const grid = $('#grid');
  grid.replaceChildren();
  items.forEach(([group,,name,desc],i) => {
    if(category && category !== group) return;
    if(!normalize([...name,...desc].join(' ')).includes(normalize(search.value))) return;
    const card = document.createElement('button');
    card.className = 'card';
    card.innerHTML = details(i);
    card.onclick = () => show(i);
    grid.append(card);
  });
  if(!grid.childElementCount) {
    grid.innerHTML = `<div class="empty">${t('مفيش أصناف مطابقة','No items found')} <button>${t('عرض الكل','Show all')}</button></div>`;
    $('.empty button').onclick = () => {search.value=''; category=0; update(); search.focus()};
  }
}
function update() {
  document.documentElement.lang = t('ar','en');
  document.documentElement.dir = t('rtl','ltr');
  document.title = t('سماش كلوب | المنيو','Smash Club | Menu');
  $('#language').textContent = t('English','العربية');
  $('#special').textContent = t('★ اختيار الشيف','★ CHEF’S PICK');
  $('#headline').innerHTML = t('دابل <span>سماش</span>','DOUBLE <span>SMASH</span>');
  $('#feature').textContent = t('شوف المكونات','See details') + '  ·  ' + price(items[0][1]);
  $('#menu').textContent = t('المنيو','Our menu');
  $('#close').ariaLabel = t('إغلاق','Close');
  search.placeholder = search.ariaLabel = t('ابحث في المنيو','Search menu');
  $('footer').textContent = t('سماش كلوب  ·  منيو تجريبي والأسعار بالجنيه المصري','Smash Club  ·  Demo menu · Prices in EGP');
  const nav = $('nav');
  nav.ariaLabel = t('الأقسام','Categories');
  nav.replaceChildren();
  categories.forEach((name,i) => {
    const btn = document.createElement('button');
    btn.textContent = name[lang];
    btn.setAttribute('aria-pressed',String(i===category));
    btn.onclick = () => {
      category=i;
      for(const el of nav.children) el.setAttribute('aria-pressed',String(el===btn));
      render();
    };
    nav.append(btn);
  });
  render();
}
$('#language').onclick = () => {lang=1-lang; update()};
$('#feature').onclick = () => show(0);
$('#close').onclick = () => modal.close();
modal.onclick = e => {if(e.target===modal) modal.close()};
search.oninput = render;
update();
