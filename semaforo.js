// Simulación de semáforos con promesas
let is_sem1_released = false;
let is_sem2_released = false;

// Función para simular el 'acquire' de un semáforo
function acquire(sem_name) {
    return new Promise(resolve => {
        const check_condition = () => {
            if (sem_name === 'sem1' && is_sem1_released) {
                is_sem1_released = false;
                resolve();
            } else if (sem_name === 'sem2' && is_sem2_released) {
                is_sem2_released = false;
                resolve();
            } else {
                setTimeout(check_condition, 10);
            }
        };
        check_condition();
    });
}

// Función para simular el 'release' de un semáforo
function release(sem_name) {
    if (sem_name === 'sem1') {
        is_sem1_released = true;
    } else if (sem_name === 'sem2') {
        is_sem2_released = true;
    }
}

// Actualiza los elementos de la UI
function updateUI(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
        element.style.borderColor = '#28a745'; // Color de éxito
        element.style.color = '#28a745';
        element.style.transform = 'scale(1.1)'; // Efecto de crecimiento
    }
}

// La función 'fun_1' adaptada a la UI
async function fun_1() {
    updateUI('output1', '1');
    release('sem1');
    await acquire('sem2');
    updateUI('output3', '3');
    release('sem1');
}

// La función 'fun_2' adaptada a la UI
async function fun_2() {
    await acquire('sem1');
    updateUI('output2', '2');
    release('sem2');
    await acquire('sem1');
    updateUI('output4', '4');
}

// Función para iniciar la ejecución
function startProcess() {
    // Restablecer los valores de la UI
    document.getElementById('output1').textContent = '';
    document.getElementById('output2').textContent = '';
    document.getElementById('output3').textContent = '';
    document.getElementById('output4').textContent = '';
    document.querySelectorAll('.output-box').forEach(el => {
        el.style.borderColor = '#bbb';
        el.style.color = '#444';
        el.style.transform = 'scale(1)';
    });

    // Iniciar las funciones asíncronas
    fun_1();
    fun_2();
}

// Asignar el evento click al botón una vez que la página esté cargada
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('startButton').addEventListener('click', startProcess);
});