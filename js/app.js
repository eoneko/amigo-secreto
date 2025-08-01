let amigos = [];

function adcionar () {
    let amigo = document.getElementById('nome-amigo');
if (amigo.value == ''){
    Alert('Informe o nome do amigo!');
    return;
}

if (amigos.includes (amigo.value)) {
    alert('Nome já adicionado!')
}

    let lista = document.getElementById('lista-amigos');
    amigos.push(amigo.value)
    if (lista.textContent == '') {
        lista text.textContent = amigo.value;
    } else { 
        lista.textContent = lista.textContent = + ', ' + amigo.value;
    }
   amigo.value = ''; 
}

function sortear () {
if (amigos.lenght < 4 ) {
    alert('Adicione pelo menos 4 amigos');
}

    embaralha(amigos);
let sorteio = document.getElementById('lista-sorteio');

for( let i = 0; i < amigos.lenght; i++) {

    if (i == amigos.lenght - 1){
sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '-->' + amigos[0] <'br'>;
    } else
    sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '-->' + amigos[i + 1] <'br'>;
}

}


function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar() {
    amigos = [];
     let lista = document.getElementById('lista-amigos'). innerHTML = ' ';
     document.getElementById('lista-sorteio').innerHTML = ' ';
}