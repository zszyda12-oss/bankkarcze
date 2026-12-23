// Paragony dla płacącego: podsłuchuje odpowiedzi banku i nie zmienia reszty strony
(() => {
  const oryginal = window.fetch;
  const sekcja = document.createElement('div');

  function paragon(h){
    const c = document.createElement('canvas');
    c.width = 500; c.height = 600;
    const x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0,0,500,600);
    x.fillStyle = '#111'; x.textAlign = 'center';
    const linia = (t,y,font='24px monospace') => { x.font = font; x.fillText(t,250,y,460); };
    linia('BANK KARCZEWIC', 60, 'bold 34px monospace');
    linia('PARAGON NR ' + h.id, 110);
    linia('--------------------------------', 145);
    linia(h.kiedy ? new Date(h.kiedy).toLocaleString('pl-PL') : 'brak daty', 190);
    linia('Płacący: ' + h.od, 250);
    linia('Odbiorca: ' + h.do_kogo, 295);
    linia('--------------------------------', 345);
    linia('SUMA: ' + h.ile + ' KCZ', 410, 'bold 44px monospace');
    linia('--------------------------------', 460);
    linia('Dziękujemy!', 520);
    const a = document.createElement('a');
    a.download = 'paragon-' + h.id + '.png';
    a.href = c.toDataURL('image/png');
    a.click();
  }

  function pokaz(w){
    const tytul = document.createElement('h2');
    tytul.textContent = 'Moje paragony';
    const przyciski = w.historia.filter(h => h.od === w.nazwa).map(h => {
      const b = document.createElement('button');
      b.textContent = `Nr ${h.id}: ${h.ile} KCZ dla ${h.do_kogo}`;
      b.style.display = 'block';
      b.onclick = () => paragon(h);
      return b;
    });
    sekcja.replaceChildren(tytul, ...(przyciski.length ? przyciski : ['Brak płatności.']));
    (document.getElementById('panel') || document.body).append(sekcja);
  }

  window.fetch = async (...args) => {
    const odp = await oryginal.apply(window, args);
    if(String(args[0]).includes('/rpc/'))
      odp.clone().json().then(w => { if(w && w.historia && w.nazwa) pokaz(w); }).catch(() => {});
    return odp;
  };
})();
