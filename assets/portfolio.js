/* Native disclosure remains functional without JavaScript. The enhancement mounts only the selected PDF. */
(() => {
  const items = [...document.querySelectorAll('details.material')];
  const desktopPDF = () => matchMedia('(min-width: 701px)').matches && navigator.pdfViewerEnabled === true;
  function release(item) {
    const frame=item.querySelector('.pdf-frame');
    if(frame) { frame.remove(); }
    const preview=item.querySelector('.pdf-preview');
    if(preview) preview.hidden=false;
  }
  function mount(item) {
    const slot=item.querySelector('.pdf-slot');
    const preview=item.querySelector('.pdf-preview');
    if(!slot || !desktopPDF() || slot.querySelector('iframe')) return;
    const frame=document.createElement('iframe');
    frame.className='pdf-frame';frame.title='PDF viewer: '+item.dataset.title;
    frame.src=item.dataset.pdf+'#view=FitH';
    frame.loading='lazy';
    slot.append(frame);
    if(preview) preview.hidden=true;
    frame.addEventListener('error',()=>release(item),{once:true});
  }
  items.forEach(item=>{
    item.addEventListener('toggle',()=>{
      if(!item.open){release(item);return;}
      items.forEach(other=>{if(other!==item && other.name===item.name){other.open=false;release(other);}});
      mount(item);
    });
  });
  matchMedia('(min-width: 701px)').addEventListener('change',()=>items.forEach(item=>{if(item.open){release(item);mount(item);}}));
  const reader=document.querySelector('[data-cv-reader]');
  if(reader){
    const sheets=[...reader.querySelectorAll('[data-cv-page]')], controls=reader.querySelector('.cv-controls'),prev=reader.querySelector('[data-cv-prev]'),next=reader.querySelector('[data-cv-next]'),status=reader.querySelector('[data-cv-status]');let current=0;
    function show(){sheets.forEach((s,i)=>s.hidden=i!==current);status.textContent=`Page ${current+1} of ${sheets.length}`;prev.disabled=current===0;next.disabled=current===sheets.length-1;}
    if(sheets.length>1){controls.hidden=false;prev.addEventListener('click',()=>{if(current>0){current--;show();}});next.addEventListener('click',()=>{if(current<sheets.length-1){current++;show();}});show();}
  }
})();
