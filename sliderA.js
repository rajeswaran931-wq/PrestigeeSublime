const slide=["/Images/A1.jpeg","/Images/A2.jpeg","/Images/A3.jpeg","/Images/A4.jpeg"]

let numero= 0;



function ChangeSlide(sens){
    numero=numero+ sens;
    if(numero >= slide.length) numero = 0;
    if(numero < 0) numero = slide.length - 1;
    document.getElementById("slide").src= slide[numero];

}
setInterval(() => ChangeSlide(1), 4000);
