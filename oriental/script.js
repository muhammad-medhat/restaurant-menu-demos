// Category, price in EGP, Arabic and English names, Arabic and English descriptions.
// Each photo is numbered by its position in the menu, starting at zero.
const items = [
  [1,395,['مشويات مشكلة','Mixed Grill'],['كباب وكفتة وشيش طاووق على عيش بلدي مع طماطم مشوية وبقدونس.','Beef kebab, kofta and chicken skewers on flatbread with grilled tomato and parsley.']],
  [1,230,['نصف دجاجة مشوية','Charcoal Chicken'],['نصف دجاجة متبلة بالليمون والثوم، مشوية على الفحم مع أرز.','Half a chicken marinated in lemon and garlic, grilled over charcoal and served with rice.']],
  [1,265,['كفتة الحاتي','Grilled Kofta'],['أصابع كفتة بقري بالتوابل على عيش بلدي مع بقدونس.','Spiced beef kofta on Egyptian flatbread with parsley.']],
  [2,65,['حمص بالطحينة','Hummus'],['حمص مهروس بالطحينة والليمون وزيت الزيتون.','Chickpeas blended with tahini, lemon and olive oil.']],
  [2,95,['ورق عنب','Vine Leaves'],['ورق عنب محشو بالأرز والخضرة مع عصير الليمون.','Grape leaves stuffed with rice and fresh herbs, finished with lemon juice.']],
  [3,310,['فتة باللحمة','Beef Fattah'],['طبقات عيش محمص وأرز وقطع لحم بقري مع صلصة الطماطم والثوم والخل.','Toasted bread, rice and tender beef layered with tomato, garlic and vinegar sauce.']],
  [4,90,['أم علي','Om Ali'],['رقائق عجين مخبوزة باللبن والقشطة مع المكسرات والزبيب.','Baked pastry pudding with milk, cream, nuts and raisins.']],
  [4,110,['بقلاوة بالفستق','Pistachio Baklava'],['طبقات جلاش مقرمشة محشوة بالفستق مع شربات خفيف.','Crisp layers of filo with pistachios and light syrup.']],
  [5,45,['كركديه مثلج','Iced Hibiscus'],['كركديه بارد مع ثلج ونعناع طازج.','Chilled hibiscus tea served over ice with fresh mint.']]
];
const categories = [['الكل','All'],['مشويات','Grills'],['مقبلات','Mezze'],['أطباق رئيسية','Mains'],['حلويات','Desserts'],['مشروبات','Drinks']];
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
  document.title = t('دار الكرم | المنيو','Dar El Karam | Menu');
  $('.brand span').textContent = t('دار الكرم','Dar El Karam');
  $('#language').textContent = t('English','العربية');
  $('#special').textContent = t('طبق الدار','HOUSE SPECIAL');
  document.querySelector('#headline').textContent = items[0][2][lang];
  $('#feature').textContent = t('المكوّنات','See details') + '  ·  ' + price(items[0][1]);
  $('#menu').textContent = t('قائمة الطعام','Our menu');
  $('#close').ariaLabel = t('إغلاق','Close');
  search.placeholder = search.ariaLabel = t('ابحث عن صنف','Search menu');
  $('footer').textContent = t('دار الكرم  ·  منيو تجريبي والأسعار بالجنيه المصري','Dar El Karam  ·  Demo menu · Prices in EGP');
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
