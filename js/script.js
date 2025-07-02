const boton = document.getElementById('modo-oscuro')
boton.addEventListener('click',() => {
    document.body.classList.toggle('dark')

    if(document.body.classList.contains('dark')){
        boton.title = 'Modo claro'
    }else{
        boton.title = 'Modo Oscuro'
    }
})