const menu=document.querySelector('.menu');const nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));


// 目的別学習ロードマップ：画像・PDF・関連コースを切り替える
(() => {
  const dialog = document.querySelector('#roadmap-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const preview = document.querySelector('#roadmap-image');
  const heading = document.querySelector('#roadmap-dialog-title');
  const download = document.querySelector('#roadmap-download');
  const fullImage = document.querySelector('#roadmap-full-image');
  const courseLinks = document.querySelector('#roadmap-course-links');
  let lastTrigger = null;
  document.querySelectorAll('[data-roadmap]').forEach(card => {
    card.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      const id = card.dataset.roadmap;
      const title = card.querySelector('.roadmap-card-title').textContent;
      lastTrigger = card;
      heading.textContent = title;
      preview.src = card.getAttribute('href');
      preview.alt = title + 'の学習ロードマップ（学習の流れと目標）';
      fullImage.href = card.getAttribute('href');
      download.href = 'assets/roadmaps/' + id + '.pdf';
      download.download = title + '.pdf';
      dialog.style.setProperty('--dialog-accent', card.style.getPropertyValue('--roadmap-accent'));
      courseLinks.replaceChildren(document.getElementById('roadmap-' + id + '-links').content.cloneNode(true));
      dialog.showModal();
      dialog.scrollTop = 0;
      document.body.classList.add('roadmap-modal-open');
    });
  });
  dialog.querySelector('.roadmap-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }});
  dialog.addEventListener('close', () => {
    document.body.classList.remove('roadmap-modal-open');
    if (lastTrigger) lastTrigger.focus({preventScroll:true});
  });
})();
