cw.1
obsluga kliknięcia zmienia tylko wartość w stan, a następnie wywołuje render(), ponieważ ta funkcja odpowiada za wszystkie zmiany na stronie (aktualizuje wyświetlaną liczbę, blokuje przyciski jesli zostana osiagniete skrajne wartosci licznika oraz dodaje lub usuwa klasę max, gdy licznik osiągnie 50). Dzięki temu nie musimy po każdym kliknięciu osobno zmieniać wszystkich tych elementów.

cw.2
textContent sprawia, ze  <img src=x onerror=alert(1)>, wyswietla sie po prostu jako nazwa gry (tekst)
innerHTML sprawia, ze kod HTML zawarty w nazwie wykonje się i po otwarciu strony wyskakuje okno komunikatu z liczbą 1.

cw.3
Po usunięciu preventdefault, po dodaniu gry formularz odswieża się i gra od razu znika z w wyświetlanej listy. Ta funkcja blokowała odswieżanie się strony, bo to prowadzi do ponownego uruchomienia kodu i wyczyszczenia tablicy stan.elementy, w której przechowywane są dodane gry.

cw.4
Filtr trzymamy w stanie, żeby program pamiętał po czym filtrujemy liste. Budujemy listę od nowa, ponieważ wtedy po dodaniu nowej gry program automatycznie sprawdza, czy pasuje ona do wpisanego filtra. Dzięki temu po dodaniu nowej gry program od razu sprawdza czy ta gra pasuje do filtra i czy ma wyświetlić się na liście.