// crea una clase que modele un cronometro
class cronometro {
    constructor(minutos, segundos){
        this.minutos = minutos;
        this.segundos = segundos;
    }
    //debe incluir un metodo que muestre los minutos y segundos trasncurridos
    showInfo(){
        console.log(`este objeto fue creado a las 22:${this.minutos} :${this.segundos}`);

    }
} const horaBase = new cronometro(0,0); horaBase.showInfo();
// implementa una pagina con btn reiniciar cronometro a cero

//imprementa el boton tiempo transcurrido