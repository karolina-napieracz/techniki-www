const stan = {
  elementy: [
    { nazwa: 'Catan', gracze: 4, wypozyczenia: 12 },
    { nazwa: 'Dixit', gracze: 6, wypozyczenia: 7 },
    { nazwa: 'Azul', gracze: 4, wypozyczenia: 15 },
    { nazwa: 'Carcassonne', gracze: 5, wypozyczenia: 9 },
    { nazwa: 'Splendor', gracze: 4, wypozyczenia: 4 },
    { nazwa: 'Codenames', gracze: 8, wypozyczenia: 11 },
    { nazwa: 'Wsiąść do pociągu', gracze: 5, wypozyczenia: 6 },
    { nazwa: 'Patchwork', gracze: 2, wypozyczenia: 3 },
    {nazwa:  '<img src=x onerror=alert(1)>', gracze:3, wypozyczenia:4}
  ],
  odwrocone: false
};

const lista = document.querySelector('#lista');
const licznik = document.querySelector('#licznik');

const przycisk = document.querySelector('#odwroc');

function render() {
  const widok = [...stan.elementy];

  //sortowanie malejaco wedlug wypozyczen
  widok.sort((a, b) => b.wypozyczenia - a.wypozyczenia);

  //odwracanie kolejności
  if (stan.odwrocone) {
    widok.reverse();
  }

  //czyszcsenie listy
  lista.replaceChildren();

  //tworzenie elementow listy
  for (const p of widok) {
    const li = document.createElement('li');

    const nazwa = document.createElement('strong');
    nazwa.innerHTML = p.nazwa;

    const meta = document.createElement('span');
    meta.className = 'meta';
    meta.textContent = ` · graczy: ${p.gracze}, wypożyczeń: ${p.wypozyczenia}`;

    li.append(nazwa, meta);
    lista.append(li);
  }

  //aktualizacja licznika
  licznik.textContent = `Elementów: ${widok.length}`;
}

//obsługa przycisku
przycisk.addEventListener('click', () => {
  stan.odwrocone = !stan.odwrocone;
  render();
});

render()