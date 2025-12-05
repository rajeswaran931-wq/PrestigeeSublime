const slide=["I1.jpeg","I2.jpeg","I1.jpeg","I2.jpeg"]

let numero= 0;



function ChangeSlide(sens){
    numero=numero+ sens;
    if(numero >= slide.length) numero = 0;
    if(numero < 0) numero = slide.length - 1;
    document.getElementById("slide").src= slide[numero];

}
setInterval(() => ChangeSlide(1), 4000);

    


