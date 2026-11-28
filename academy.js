(() => {
  const $ = id => document.getElementById(id);
  const list = courses.flatMap(c => c.lessons.map((lesson,i) => ({id:c.slug+'-'+(i+1),course:c.name,lesson})));
  const url = id => '#ders/'+id;
  const key = 'ayca.academy.v1';
  function day(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
  const today=day(new Date());
  let data;
  try{data=JSON.parse(localStorage.getItem(key))||{};}catch{data={};}
  const ids=new Set(list.map(x=>x.id));
  const seen=new Set((Array.isArray(data.seen)?data.seen:[]).filter(x=>ids.has(x)));
  const done=new Set((Array.isArray(data.done)?data.done:[]).filter(x=>ids.has(x)));
  let start=/^\d{4}-\d{2}-\d{2}$/.test(data.start)?data.start:today;
  let pace=[1,2,4].includes(data.pace)?data.pace:2;
  function save(){try{localStorage.setItem(key,JSON.stringify({seen:[...seen],done:[...done],start,pace}));}catch{$('storage-note').textContent='Tarayıcı kayıt alanı kapalı. İlerleme yalnızca bu oturumda tutuluyor.';}}
  save();
  function el(tag,txt,cls){const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e;}
  function lessonLink(x){const a=el('a',(done.has(x.id)?'✓ ':'')+x.lesson[0],'lesson-link');a.href=url(x.id);return a;}
  function update(){
    const pct=Math.round(done.size/list.length*100);
    $('progress-value').textContent='%'+pct;
    $('progress').value=done.size;
    $('remaining').textContent=done.size===list.length?'Başlangıç eğitim yolunu tamamladın.':'Başlangıç eğitim yolunda '+(list.length-done.size)+' ders kaldı.';
    $('visited').textContent=seen.size+' / '+list.length+' derse girdin (%'+Math.round(seen.size/list.length*100)+'). '+done.size+' dersi tamamladın.';
    $('courses').replaceChildren();
    for(const c of courses){
      const entries=list.filter(x=>x.course===c.name);
      const box=el('section',null,'course'),ol=el('ol');
      box.append(el('small',entries.filter(x=>done.has(x.id)).length+' / '+entries.length+' tamamlandı','count-label'),el('h3',c.name),el('p',c.description));
      entries.forEach(x=>{const li=el('li');li.append(lessonLink(x));ol.append(li);});box.append(ol);$('courses').append(box);
    }
    $('days').replaceChildren();
    for(let i=0;i<list.length;i+=pace){
      const d=new Date(start+'T12:00:00');d.setDate(d.getDate()+i/pace);
      const row=el('div',null,'day-row'),current=day(d)===today;
      const label=(current?'Bugün · ':'')+d.toLocaleDateString('tr-TR',{day:'numeric',month:'short',weekday:'short'});
      row.append(el('strong',label,current?'today':''));const links=el('div');const batch=list.slice(i,i+pace);
      links.append(el('small',[...new Set(batch.map(x=>x.course))].join(' / '),'count-label'),el('br'));
      batch.forEach(x=>links.append(lessonLink(x)));row.append(links);$('days').append(row);
    }
  }
  $('start').value=start;$('pace').value=String(pace);
  $('plan-form').onsubmit=e=>{e.preventDefault();start=$('start').value;pace=Number($('pace').value);save();update();$('plan-status').textContent='Ajandan güncellendi.';};
  const reader=$('reader'),home=$('home');
  function route(){
    const x=list.find(item=>url(item.id)===location.hash);
    reader.hidden=!x;home.hidden=!!x;
    if(!x){document.title='Veri analizi defteri · Neriman Ayça';update();if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();return;}
    seen.add(x.id);save();update();
    const [title,intro,code,result,question,choices,answer,why]=x.lesson;
    reader.replaceChildren();const back=el('a','← Eğitimlere dön','back');back.href='#egitim';
    const h=el('h1',title);h.tabIndex=-1;
    const pre=el('pre');pre.append(el('code',code));reader.append(back,el('p',x.course+' · Ders '+x.id.split('-')[1]+' / 4','eyebrow'),h,el('p',intro),pre,el('h2','Sonucu yorumla'),el('p',result));
    const form=el('form'),fs=el('fieldset');fs.append(el('legend',question));
    choices.forEach((s,i)=>{const label=el('label',null,'choice'),radio=el('input');radio.type='radio';radio.name='yanit';radio.value=i;radio.required=true;label.append(radio,document.createTextNode(s));fs.append(label);});
    const feedback=el('p',done.has(x.id)?'Bu dersi tamamladın.':'','feedback');feedback.setAttribute('role','status');
    const submit=el('button','Yanıtı kontrol et');fs.append(submit);form.append(fs);reader.append(form,feedback);
    form.onsubmit=e=>{e.preventDefault();const correct=Number(new FormData(form).get('yanit'))===answer;
      if(correct){done.add(x.id);save();update();feedback.textContent='Doğru. '+why+' · '+done.size+'/'+list.length+' ders tamamlandı.';}
      else feedback.textContent='Tekrar dene. Yukarıdaki örneği ve çıktısını incele.';};
    const next=list[list.indexOf(x)+1];const jump=el('a',next?'Sonraki ders · '+next.lesson[0]:'Eğitim yoluma dön','lesson-link');jump.href=next?url(next.id):'#egitim';reader.append(jump);
    document.title=title+' · '+x.course;window.scrollTo(0,0);h.focus({preventScroll:true});
  }
  addEventListener('hashchange',route);route();
})();
