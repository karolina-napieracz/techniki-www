const stan = {
  elementy: [],
  filtr: ''
};

const form = document.querySelector('#formularz');
const blad = document.querySelector('#blad');
const szukaj = document.querySelector('#szukaj');

function render() {
  const lista = document.querySelector('#lista');
  const licznik = document.querySelector('#licznik');

  const pasujace = stan.elementy.filter((el) =>
    el.nazwa.toLowerCase().includes(stan.filtr)
  );

  lista.innerHTML = '';

  licznik.textContent = `Pokazano ${pasujace.length} z ${stan.elementy.length}`;

  if (pasujace.length === 0) {
    const li = document.createElement('li');
    li.textContent = `Brak wyników dla „${stan.filtr}”`;
    lista.appendChild(li);
    return;
  }

  pasujace.forEach((element) => {
    const li = document.createElement('li');

    li.textContent = `${element.nazwa} - ${element.gracze} graczy - wypożyczenia: ${element.wypozyczenia}`;

    lista.appendChild(li);
  });
}

//wyszukiwanie na żywo
szukaj.addEventListener('input', (e) => {
  stan.filtr = e.target.value.trim().toLowerCase();
  render();
});

//dodawanie nowych elementów
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const fd = new FormData(form);

  const nazwa = fd.get('nazwa').trim();
  const gracze = Number(fd.get('gracze'));

  if (nazwa.length < 3) {
    blad.textContent = 'Nazwa za krótka.';
    return;
  }

  if (!Number.isInteger(gracze) || gracze < 1 || gracze > 8) {
    blad.textContent = 'Podaj liczbę całkowitą od 1 do 8.';
    return;
  }

  stan.elementy.push({
    nazwa,
    gracze,
    wypozyczenia: 0
  });

  blad.textContent = '';
  form.reset();
  form.elements.nazwa.focus();

  render();
});

render();
