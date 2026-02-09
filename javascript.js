const monster = document.getElementById('monster');
const inputclave = document.getElementById('input-clave');
const inputclave1 = document.getElementById('input-clave1');

inputclave.addEventListener('focus',()=>{
    SegirPunteroMouse = false;
    let cont = 1;
    const cubrirOjo =setInterval(() =>{ 
        monster.src = 'img/cover/'+cont+'.png';
        if (cont < 8) {
            cont++;
        }else{
            clearInterval(cubrirOjo);
    }
},60);
})

inputclave.addEventListener('blur',()=>{
    SegirPunteroMouse = true;
    let cont = 7;
    const descubrirOjo =setInterval(() =>{ 
        monster.src = 'img/cover/'+cont+'.png';
        if (cont > 1) {
            cont--;
        }else{
            clearInterval(descubrirOjo);
    }
},60);
})

inputclave1.addEventListener('focus',()=>{
    SegirPunteroMouse = false;
    let cont = 1;
    const cubrirOjo =setInterval(() =>{ 
        monster.src = 'img/cover/'+cont+'.png';
        if (cont < 8) {
            cont++;
        }else{
            clearInterval(cubrirOjo);
    }
},60);
})

inputclave1.addEventListener('blur',()=>{
    SegirPunteroMouse = true;
    let cont = 7;
    const descubrirOjo =setInterval(() =>{ 
        monster.src = 'img/cover/'+cont+'.png';
        if (cont > 1) {
            cont--;
        }else{
            clearInterval(descubrirOjo);
    }
},60);
})