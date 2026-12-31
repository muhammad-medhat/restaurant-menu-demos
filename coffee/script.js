// Category, EGP, names [ar, en], ingredients [ar, en]. Photos follow item order.
const items = [
  [1,85,['كابتشينو','Cappuccino'],['إسبريسو وحليب ساخن مع طبقة كثيفة من الرغوة.','Espresso and steamed milk under a thick cap of foam.']],
  [2,115,['سبانش لاتيه مثلج','Iced Spanish Latte'],['إسبريسو مع حليب مكثف محلى وحليب بارد ومكعبات ثلج.','Espresso, sweetened condensed milk and cold milk over ice.']],
  [4,145,['تشيز كيك بالفستق','Pistachio Cheesecake'],['تشيز كيك كريمي على قاعدة بسكويت مع صوص الفستق.','Creamy cheesecake, biscuit crust and pistachio sauce.']],
  [1,55,['إسبريسو','Espresso'],['جرعة قهوة مركزة من حبوب متوسطة التحميص.','A concentrated shot of medium-roast coffee.']],
  [1,95,['شوكولاتة ساخنة','Hot Chocolate'],['كاكاو بالحليب مع كريمة مخفوقة ورقائق شوكولاتة.','Hot cocoa with milk, whipped cream and chocolate shavings.']],
  [2,120,['ماتشا لاتيه مثلج','Iced Matcha Latte'],['شاي ماتشا أخضر مع حليب بارد وثلج.','Whisked green matcha with cold milk and ice.']],
  [2,70,['كركديه بالبرتقال','Hibiscus & Orange'],['كركديه بارد مع شريحة برتقال وثلج.','Chilled hibiscus tea with orange and ice.']],
  [3,65,['كرواسون بالزبدة','Butter Croissant'],['طبقات من عجينة مورّقة بالزبدة بقشرة ذهبية.','Flaky layers of buttery pastry with a golden crust.']],
  [4,125,['براوني بالآيس كريم','Brownie à la Mode'],['براوني شوكولاتة داكنة مع آيس كريم فانيليا.','Dark chocolate brownie with a scoop of vanilla ice cream.']]
];
const categories = [['الكل','All'],['ساخن','Hot'],['بارد','Cold'],['مخبوزات','Bakery'],['حلويات','Desserts']];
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
  document.title = t('كوفي هاوس | المنيو','Coffee House | Menu');
  $('#language').textContent = t('English','العربية');
  $('#special').textContent = t('اختيار الباريستا','BARISTA’S PICK');
  document.querySelector('#headline').textContent = items[0][2][lang];
  $('#feature').textContent = t('المكوّنات','See details') + '  ·  ' + price(items[0][1]);
  $('#menu').textContent = t('قائمة الكافيه','Our menu');
  $('#close').ariaLabel = t('إغلاق','Close');
  search.placeholder = search.ariaLabel = t('ابحث في المنيو','Search menu');
  $('footer').textContent = t('كوفي هاوس  ·  منيو تجريبي والأسعار بالجنيه المصري','Coffee House  ·  Demo menu · Prices in EGP');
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
