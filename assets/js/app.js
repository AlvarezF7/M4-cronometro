  class Cronometro {
  constructor() {
    this.horas = 0;
    this.minutos = 0;
    this.segundos = 0;
    this.intervalo = null;

    //DOM
    this.spanHoras = document.querySelector(".hour");
    this.spanMinutos = document.querySelector(".minutes");
    this.spanSegundos = document.querySelector(".seconds");
  }
  iniciar() {
    if (this.intervalo) return;

    this.intervalo = setInterval(() => {
      this.segundos++;

      if (this.segundos === 60) {
        this.segundos = 0;
        this.minutos++;

        if (this.minutos === 60) {
          this.minutos = 0;
          this.horas++;
        }
      }

      this.mostrarTiempo();
    }, 1000);
  }

  detener() {
    clearInterval(this.intervalo);
    this.intervalo = null;
  }

  resetear() {
    this.detener();
    this.horas = 0;
    this.minutos = 0;
    this.segundos = 0;
    this.mostrarTiempo();
  }

  mostrarTiempo() {
     // convierte números en formato "00"
    this.spanHoras.textContent = this.horas < 10 ? "0" + this.horas : this.horas;
    this.spanMinutos.textContent = this.minutos < 10 ? "0" + this.minutos : this.minutos;
    this.spanSegundos.textContent = this.segundos < 10 ? "0" + this.segundos : this.segundos;

    //lo pasa a string
    const tiempo = `Tiempo transcurrido ${this.spanHoras.textContent}:${this.spanMinutos.textContent}:${this.spanSegundos.textContent}`;
      console.log(tiempo); 
      return tiempo;       
  }
}

//eventos de escucha
const crono1 = new Cronometro();
crono1.mostrarTiempo(); // muestra 00:00:00

const btnStart = document.getElementById('start');
const btnStop  = document.getElementById('stop');
const btnReset = document.getElementById('reset');
const btnShow = document.getElementById('showTime');

btnStart.addEventListener('click', () => crono1.iniciar());
btnStop.addEventListener('click', () => crono1.detener());
btnReset.addEventListener('click', () => crono1.resetear());

btnShow.addEventListener('click',() => {
   const tiempo = crono1.mostrarTiempo();
   window.alert(tiempo);
} )
