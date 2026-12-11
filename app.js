let contador = 0;

const valorSpan = document.getElementById('valor');
const btnSumar = document.getElementById('sumar');
const btnRestar = document.getElementById('restar');
const btnReset = document.getElementById('reset');

function actualizarVista() {
  valorSpan.textContent = contador;
  valorSpan.style.color = contador > 0 ? 'green' : contador < 0 ? 'red' : 'black';
}

btnSumar.addEventListener('click', () => {
  contador++;
  actualizarVista();
});

btnRestar.addEventListener('click', () => {
  contador--;
  actualizarVista();
});

btnReset.addEventListener('click', () => {
  contador = 0;
  actualizarVista();
});