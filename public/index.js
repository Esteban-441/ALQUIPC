let clienteActual = null;

function configAlqui(event,next) {
    if (event) event.preventDefault();
    
    var nombre = document.getElementById('nombre').value;
    var telefono = document.getElementById('telefono').value;
    var email = document.getElementById('email').value;
    var servicio = document.getElementById('servicio');
    
    if(nombre == '' || telefono == '' || email == '') {
        alert('Ingrese los datos requeridos');
        return; 
    }
    
    let id = uuid.v4();
    clienteActual = {
        id: id,
        nombre: nombre,   
        telefono: telefono,
        email: email
    };
    
    servicio.innerHTML = `
        <form action="" id="formAlquiler">
            <h2>Información del alquiler</h2>
            <select name="tipoServicio" id="tipoServicio" class="form-select mb-3">
                <option value="">Tipo de servicio</option>
                <option value="dentro">Dentro de la ciudad</option>
                <option value="fuera">Fuera de la ciudad</option>
                <option value="establecimiento">Dentro del establecimiento</option>
            </select>
            <input type="number" placeholder="Número de equipos (mín. 2)" id="numEquipos" min="2" class="form-control mb-3">
            <input type="number" placeholder="Número de días" id="numDias" min="1" class="form-control mb-3">
            <input type="number" placeholder="Días adicionales" id="diasAdicionales" value="0" min="0" class="form-control mb-3">
            <button type="submit" class="btn btn-success w-100">Enviar</button>
        </form>
    `;
    
    console.log('Cliente creado:', clienteActual);
    document.getElementById('formAlquiler').addEventListener('submit', function(e) {
        e.preventDefault();
        procesarAlquiler();
    });
    
    if(next) next();
}

function procesarAlquiler() {
    const tipoServicio = document.getElementById('tipoServicio');
    const numEquipos = parseInt(document.getElementById('numEquipos').value);
    const numDias = parseInt(document.getElementById('numDias').value);
    const diasAdicionales = parseInt(document.getElementById('diasAdicionales').value) || 0;
    
    // Validaciones
    if (!tipoServicio.value || numEquipos < 2 || numDias < 1) {
        alert('Complete todos los campos. Mínimo 2 equipos y 1 día.');
        return;
    }
    const precioPorDia = 35000;
    let costoBase = numEquipos * numDias * precioPorDia;
    
    // Días adicionales con 2% descuento
    let costoDiasAdicionales = 0;
    if (diasAdicionales > 0) {
        costoDiasAdicionales = numEquipos * diasAdicionales * (precioPorDia * 0.98);
    }
    
    let subtotal = costoBase + costoDiasAdicionales;
    let total = subtotal;
    let ajusteTexto = '';
    
    if (tipoServicio.value === 'fuera') {
        let incremento = subtotal * 0.05;
        total = subtotal + incremento;
        ajusteTexto = `<div class="alert alert-warning">Incremento por domicilio (5%): +$${incremento.toLocaleString()}</div>`;
    } else if (tipoServicio.value === 'establecimiento') {
        let descuento = subtotal * 0.05;
        total = subtotal - descuento;
        ajusteTexto = `<div class="alert alert-success">Descuento por establecimiento (5%): -$${descuento.toLocaleString()}</div>`;
    }    
    mostrarFactura(tipoServicio.options[tipoServicio.selectedIndex].text, numEquipos, numDias, diasAdicionales, total, ajusteTexto);
}
function mostrarFactura(tipoTexto, equipos, dias, diasExtra, total, ajuste) {
    const servicio = document.getElementById('servicio');
    
    servicio.innerHTML = `
        <div class="card">
            <div class="card-header bg-success text-white text-center">
                <h2>FACTURA ALQUIPC</h2>
            </div>
            <div class="card-body">
                <div class="row mb-3">
                    <div class="col-md-6">
                        <strong>ID Cliente:</strong> ${clienteActual.id}
                    </div>
                    <div class="col-md-6">
                        <strong>Cliente:</strong> ${clienteActual.nombre}
                    </div>
                </div>
                <div class="row mb-3">
                    <div class="col-md-6">
                        <strong>Email:</strong> ${clienteActual.email}
                    </div>
                    <div class="col-md-6">
                        <strong>Fecha:</strong> ${new Date().toLocaleDateString()}
                    </div>
                </div>
                <hr>
                <p><strong>Tipo de alquiler:</strong> ${tipoTexto}</p>
                <p><strong>Equipos alquilados:</strong> ${equipos}</p>
                <p><strong>Días iniciales:</strong> ${dias}</p>
                <p><strong>Días adicionales:</strong> ${diasExtra}</p>
                
                ${ajuste}
                
                <div class="alert alert-primary text-center">
                    <h3>TOTAL A PAGAR: $${total.toLocaleString()}</h3>
                </div>
            </div>
        </div>
    `;
    
    console.log('Factura generada para:', clienteActual.nombre, 'Total:', total);
}