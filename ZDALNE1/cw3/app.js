const stan = {
  elementy: []
};

const form = document.querySelector('#formularz');
const blad = document.querySelector('#blad');

function render() {
  const lista = document.querySelector('#lista');

  lista.innerHTML = '';

  stan.elementy.forEach((element) => {
    const li = document.createElement('li');

    li.textContent = `${element.nazwa} - ${element.gracze} graczy - wypożyczenia: ${element.wypozyczenia}`;

    lista.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  //e.preventDefault();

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

render()