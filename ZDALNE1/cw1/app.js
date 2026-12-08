const KROK = 5; 
const MAX = KROK * 10; 
// stan — jedyne źródło prawdy 
const stan = { licznik: 0 }; 
const wartosc = document.querySelector('#wartosc'); 
// ↓ Twój kod: kroki 1–5 ze slajdu 
const info = document.querySelector('#info');
const plus = document.querySelector('#plus');
const minus = document.querySelector('#minus');
const zeruj = document.querySelector('#zeruj');

function render() {
  wartosc.textContent = stan.licznik;
  info.textContent = `Krok ${KROK}, maximum ${MAX}`;

  minus.disabled = stan.licznik === 0;
  zeruj.disabled = stan.licznik === 0;
  plus.disabled = stan.licznik === MAX;

  wartosc.classList.toggle('max', stan.licznik === MAX);
}

plus.addEventListener('click', () => {
  stan.licznik = Math.min(MAX, stan.licznik + KROK);
  render();
});

minus.addEventListener('click', () => {
  stan.licznik = Math.max(0, stan.licznik - KROK);
  render();
});

zeruj.addEventListener('click', () => {
  stan.licznik = 0;
  render();
});

render();
//   „LICZNIK” (następny slajd)