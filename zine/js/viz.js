
function szkic(p) {
    let dane = [];

    p.preload = function () {
        p.loadJSON('dane.json', function(wynik) {
            dane = wynik;
            console.log("Wczytane dane:", dane);
        });
    };

    p.setup = function () {
        let kontener = document.getElementById('wykres');
        p.createCanvas(kontener.clientWidth, 350);
    };

    p.draw = function () {
        p.background(245, 240, 250);

        if (dane.length == 0) {
            p.fill(0);
            p.textAlign(p.CENTER);
            p.text("Brak danych do wykresu", p.width / 2, 175);
            return;
        }

        let style = []; //zliczanie stylow artystycznych

        for (let i = 0; i < dane.length; i++) {
            let istnieje = false;

            for (let j = 0; j < style.length; j++) {
                if (style[j] == dane[i].styl) {
                    istnieje = true;
                }
            }

            if (istnieje == false) {
                style.push(dane[i].styl);
            }
        }

        let szer = p.width / style.length;

        for (let i = 0; i < style.length; i++) {
            let liczba = 0;

            for (let j = 0; j < dane.length; j++) {
                if (dane[j].styl == style[i]) {
                    liczba++;
                }
            }

            let wys = liczba * 40;

            p.fill(0);
            p.rect(i * szer + 10, 260 - wys, szer - 20, wys);

            p.fill(40);
            p.textAlign(p.CENTER);
            p.text(style[i], i * szer + szer / 2, 285);
            p.text(liczba, i * szer + szer / 2, 245 - wys);
        }
    };

    p.windowResized = function () {
        let kontener = document.getElementById('wykres');

        if (kontener) {
            p.resizeCanvas(kontener.clientWidth, 350);
        }
    };
}

new p5(szkic, 'wykres');
