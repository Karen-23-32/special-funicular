export class Usuario {
    constructor(nombre, apellidoP, apellidoM, matricula, correo, telefono, tipo) {
        this.nombre = nombre;
        this.apellidoP = apellidoP;
        this.apellidoM = apellidoM;
        this.matricula = matricula;
        this.correo = correo;
        this.telefono = telefono;
        this.tipo = tipo; // 'Pasajero', 'Conductor', o 'Pasajero/Conductor'
    }
}

export class Vehiculo {
    constructor(marca, modelo, placas) {
        this.marca = marca;
        this.modelo = modelo;
        this.placas = placas;
    }
}

export class Viaje {
    constructor(origen, destino, costo, asientos, conductorNombre) {
        this.origen = origen;
        this.destino = destino;
        this.costo = costo;
        this.asientosDisponibles = asientos;
        this.conductorNombre = conductorNombre;
        this.estado = 'disponible'; // Estados: 'disponible', 'confirmado'
        this.pasajeroAceptado = null; // Guardar aquí el nombre del pasajero
    }

    aceptarPasajero(nombrePasajero) {
        if (this.asientosDisponibles > 0) {
            this.pasajeroAceptado = nombrePasajero;
            this.asientosDisponibles -= 1;
            this.estado = 'confirmado';
            return true;
        }
        return false;
    }
}