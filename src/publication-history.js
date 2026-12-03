const monthNames=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));

export function formatPublicationPeriod(start,end){
  const first=monthNames[Number(start.slice(5,7))-1],last=monthNames[Number(end.slice(5,7))-1];
  const label=start.slice(0,7)===end.slice(0,7)?first+' '+end.slice(0,4):start.slice(0,4)===end.slice(0,4)?first+'–'+last+' '+end.slice(0,4):first+' '+start.slice(0,4)+' – '+last+' '+end.slice(0,4);
  return label[0].toUpperCase()+label.slice(1);
}

export function createPublicationHistory({catalog,currentPeriod,baseURL,snapshotId,standalone=false,archiveError=false}){
  const byId=new Map(catalog.periods.map(period=>[period.id,period]));
  byId.set(currentPeriod.id,{...currentPeriod,href:'index.html',previewHref:'Рынок УЦ — просмотр.html'});
  const periods=[...byId.values()].sort((a,b)=>b.id.localeCompare(a.id));
  const actualId=snapshotId||currentPeriod.id;
  const requestedId=new URL(location.href).searchParams.get('period')||actualId;
  const selected=byId.get(requestedId);
  const navigate=(id,replace=false)=>{
    const period=byId.get(id);if(!period)return;
    const url=new URL(standalone?period.previewHref:period.href,baseURL);
    url.search=location.search;url.searchParams.set('period',id);url.hash=location.hash||'#market';
    location[replace?'replace':'assign'](url.href);
  };
  if(selected&&requestedId!==actualId){navigate(requestedId,true);return;}

  const close=(focus=false)=>{
    const picker=document.querySelector('[data-radar-period-picker]');if(!picker)return;
    picker.querySelector('[role=listbox]').hidden=true;
    const button=picker.querySelector('.radar-period-button');button.setAttribute('aria-expanded','false');if(focus)button.focus();
  };
  const sync=()=>{
    const main=document.querySelector('main');if(!main)return;
    if(!selected&&!main.dataset.radarPeriodUnavailable){
      main.dataset.radarPeriodUnavailable='true';
      main.innerHTML='<section class="hero"><p class="eyebrow">Рынок УЦ</p><h1>Для этого периода нет сохранённого обзора</h1><p>Выберите доступный период в меню над заголовком.</p></section>';
    }
    const h1=main.querySelector('h1');if(!h1)return;
    const hero=h1.closest('section')||h1.parentElement;
    let eyebrow=hero.querySelector('.eyebrow');
    if(!eyebrow){eyebrow=document.createElement('p');eyebrow.className='eyebrow';h1.before(eyebrow);}
    if(eyebrow.querySelector('[data-radar-period-picker]'))return;
    const prefix=eyebrow.textContent.split('·')[0].trim();
    const picker=document.createElement('span');picker.className='radar-period-picker';picker.dataset.radarPeriodPicker='';
    const label=selected?formatPublicationPeriod(selected.periodStart,selected.periodEnd):'Выбрать период';
    picker.innerHTML='<button class="radar-period-button" type="button" aria-label="Выбрать период Radar" aria-haspopup="listbox" aria-expanded="false"><span>'+escape(label)+'</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></button><span class="radar-period-list" role="listbox" aria-label="Период Radar" hidden>'+periods.map(period=>'<button class="radar-period-option" type="button" role="option" aria-selected="'+(period.id===requestedId)+'" data-period="'+escape(period.id)+'">'+escape(formatPublicationPeriod(period.periodStart,period.periodEnd))+'</button>').join('')+(archiveError?'<span class="radar-period-error" role="status">Не удалось загрузить архив периодов</span>':'')+'</span>';
    eyebrow.replaceChildren(document.createTextNode(prefix+' · '),picker);
    const button=picker.querySelector('.radar-period-button'),list=picker.querySelector('[role=listbox]');
    const open=()=>{list.hidden=false;list.scrollTop=0;button.setAttribute('aria-expanded','true');};
    button.addEventListener('click',()=>{if(list.hidden)open();else close();});
    list.addEventListener('click',event=>{const option=event.target.closest('[data-period]');if(option)navigate(option.dataset.period);});
    picker.addEventListener('keydown',event=>{
      if(event.key==='Escape'){event.preventDefault();close(true);return;}
      if(!['ArrowDown','ArrowUp'].includes(event.key))return;
      event.preventDefault();if(list.hidden)open();
      const options=[...list.querySelectorAll('[role=option]')],current=options.indexOf(document.activeElement),down=event.key==='ArrowDown';
      options[current<0?(down?0:options.length-1):(current+(down?1:-1)+options.length)%options.length].focus();
    });
    picker.addEventListener('focusout',event=>{if(!picker.contains(event.relatedTarget))close();});
  };
  document.addEventListener('click',event=>{const picker=document.querySelector('[data-radar-period-picker]');if(picker&&!picker.contains(event.target))close();});
  const observer=new MutationObserver(sync);observer.observe(document.body,{childList:true,subtree:true});sync();
  return {destroy(){observer.disconnect();},navigate};
}
