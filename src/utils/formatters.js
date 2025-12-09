// Funciones para formatear datos

// Formatear fecha a formato local español
export const formatearFecha = (fecha) => {
    if (!fecha) return '';

    const date = new Date(fecha);
    return new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
};

// Formatear fecha solo día
export const formatearFechaCorta = (fecha) => {
    if (!fecha) return '';

    const date = new Date(fecha);
    return new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(date);
};

// Formatear moneda
export const formatearMoneda = (valor) => {
    if (valor === null || valor === undefined) return '$0.00';

    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(valor);
};

// Formatear número con separadores de miles
export const formatearNumero = (valor) => {
    if (valor === null || valor === undefined) return '0';

    return new Intl.NumberFormat('es-ES').format(valor);
};

// Formatear porcentaje
export const formatearPorcentaje = (valor) => {
    if (valor === null || valor === undefined) return '0%';

    return new Intl.NumberFormat('es-ES', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    }).format(valor / 100);
};

// Capitalizar primera letra
export const capitalizarPrimeraLetra = (texto) => {
    if (!texto) return '';
    return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
};

// Truncar texto
export const truncarTexto = (texto, longitud = 50) => {
    if (!texto) return '';
    if (texto.length <= longitud) return texto;
    return texto.substring(0, longitud) + '...';
};

// Generar ID único
export const generarId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

// Obtener fecha actual en formato ISO
export const obtenerFechaActual = () => {
    return new Date().toISOString();
};

// Calcular diferencia de días
export const calcularDiferenciaDias = (fecha1, fecha2) => {
    const date1 = new Date(fecha1);
    const date2 = new Date(fecha2);
    const diferencia = Math.abs(date2 - date1);
    return Math.ceil(diferencia / (1000 * 60 * 60 * 24));
};
