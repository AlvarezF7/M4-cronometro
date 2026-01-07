// crea una clase que modele un cronometro
/*
let contador= 0;
//este es mi objeto cronometro
class cronometro {
    constructor(hora,minutos, segundos){
        this.hora= hora;
        this.minutos = minutos;
        this.segundos = segundos;
    }
    //debe incluir un metodo que muestre los minutos y segundos trasncurridos
    showInfo(){
        console.log(`este objeto fue creado a las 22:${this.minutos} :${this.segundos}`);

    }
} const horaBase = new cronometro("0:0"); horaBase.showInfo();
// implementa una pagina con btn reiniciar cronometro a cero

//deve volver el contador a cero
function reiniciar (){
}
//imprementa el boton tiempo transcurrido
const btnReiniciar = document.getElementById('reset');
btnReiniciar.addEventListener("click", reiniciar)*/
/*---------------------------------------------*
class Cronometro {
    constructor(display) {
        this.segundos = 0;
        this.minutos = 0;
        this.intervalo = null;
        this.display =display;
    }

  iniciar() {
        if (this.intervalo) return;

        this.intervalo = setInterval(() => {
            this.segundos++;

            if (this.segundos === 60) {
                this.segundos = 0;
                this.minutos++;
            }

            this.actualizarDisplay();
        }, 1000);
    }

    actualizarDisplay() {
        const min = this.minutos.toString().padStart(2, "0");
        const seg = this.segundos.toString().padStart(2, "0");
        this.display.value = `${min}:${seg}`;
    }

    mostrarTiempo() {
        alert(`Tiempo transcurrido: ${this.minutos} minutos y ${this.segundos} segundos`);
    }

    reiniciar() {
        clearInterval(this.intervalo);
        this.intervalo = null;
        this.minutos = 0;
        this.segundos = 0;
        this.actualizarDisplay();
    }
}

const display = document.getElementById("display");
const btnReset = document.getElementById("reset");
const btnTime = document.getElementById("time");


const cronometro = new Cronometro(display);
cronometro.iniciar();

// Eventos
btnReset.addEventListener("click", () => {
    cronometro.reiniciar();
    cronometro.iniciar();
});

btnTime.addEventListener("click", () => {
    cronometro.mostrarTiempo();
});*/
