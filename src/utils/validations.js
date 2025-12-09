// Funciones de validación para formularios

export const validarProducto = (producto) => {
    const errores = {};

    if (!producto.nombre || producto.nombre.trim() === '') {
        errores.nombre = 'El nombre es obligatorio';
    }

    if (!producto.codigo || producto.codigo.trim() === '') {
        errores.codigo = 'El código es obligatorio';
    }

    if (producto.precio === '' || producto.precio < 0) {
        errores.precio = 'El precio debe ser mayor o igual a 0';
    }

    if (producto.stockActual === '' || producto.stockActual < 0) {
        errores.stockActual = 'El stock actual debe ser mayor o igual a 0';
    }

    if (producto.stockMinimo === '' || producto.stockMinimo < 0) {
        errores.stockMinimo = 'El stock mínimo debe ser mayor o igual a 0';
    }

    return {
        valido: Object.keys(errores).length === 0,
        errores
    };
};

export const validarProveedor = (proveedor) => {
    const errores = {};

    if (!proveedor.nombre || proveedor.nombre.trim() === '') {
        errores.nombre = 'El nombre es obligatorio';
    }

    if (!proveedor.contacto || proveedor.contacto.trim() === '') {
        errores.contacto = 'El contacto es obligatorio';
    }

    if (proveedor.email && !validarEmail(proveedor.email)) {
        errores.email = 'El email no es válido';
    }

    if (proveedor.telefono && !validarTelefono(proveedor.telefono)) {
        errores.telefono = 'El teléfono no es válido';
    }

    return {
        valido: Object.keys(errores).length === 0,
        errores
    };
};

export const validarEntrada = (entrada, stockActual) => {
    const errores = {};

    if (!entrada.productoId) {
        errores.productoId = 'Debe seleccionar un producto';
    }

    if (!entrada.cantidad || entrada.cantidad <= 0) {
        errores.cantidad = 'La cantidad debe ser mayor a 0';
    }

    if (entrada.precioUnitario === '' || entrada.precioUnitario < 0) {
        errores.precioUnitario = 'El precio unitario debe ser mayor o igual a 0';
    }

    if (!entrada.proveedorId) {
        errores.proveedorId = 'Debe seleccionar un proveedor';
    }

    return {
        valido: Object.keys(errores).length === 0,
        errores
    };
};

export const validarSalida = (salida, stockActual) => {
    const errores = {};

    if (!salida.productoId) {
        errores.productoId = 'Debe seleccionar un producto';
    }

    if (!salida.cantidad || salida.cantidad <= 0) {
        errores.cantidad = 'La cantidad debe ser mayor a 0';
    }

    if (salida.cantidad > stockActual) {
        errores.cantidad = `La cantidad no puede ser mayor al stock disponible (${stockActual})`;
    }

    if (!salida.motivo || salida.motivo.trim() === '') {
        errores.motivo = 'El motivo es obligatorio';
    }

    return {
        valido: Object.keys(errores).length === 0,
        errores
    };
};

// Validar formato de email
export const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

// Validar formato de teléfono (acepta varios formatos)
export const validarTelefono = (telefono) => {
    const regex = /^[\d\s\-\+\(\)]+$/;
    return regex.test(telefono) && telefono.replace(/\D/g, '').length >= 7;
};

// Validar que un número sea positivo
export const esNumeroPositivo = (valor) => {
    return !isNaN(valor) && Number(valor) >= 0;
};

// Validar que un string no esté vacío
export const noEstaVacio = (valor) => {
    return valor && valor.trim() !== '';
};
