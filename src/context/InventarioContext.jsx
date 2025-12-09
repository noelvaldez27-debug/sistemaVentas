import { createContext, useState, useEffect } from 'react';
import { supabase } from '../supabase/client';
import { obtenerFechaActual } from '../utils/formatters';

export const InventarioContext = createContext();

export const InventarioProvider = ({ children }) => {
    const [productos, setProductos] = useState([]);
    const [proveedores, setProveedores] = useState([]);
    const [entradas, setEntradas] = useState([]);
    const [salidas, setSalidas] = useState([]);
    const [loading, setLoading] = useState(true);

    // Cargar datos iniciales desde Supabase
    const fetchData = async () => {
        setLoading(true);
        try {
            const [
                { data: productosData, error: productosError },
                { data: proveedoresData, error: proveedoresError },
                { data: entradasData, error: entradasError },
                { data: salidasData, error: salidasError }
            ] = await Promise.all([
                supabase.from('productos').select('*').order('nombre'),
                supabase.from('proveedores').select('*').order('nombre'),
                supabase.from('entradas').select('*').order('fecha', { ascending: false }),
                supabase.from('salidas').select('*').order('fecha', { ascending: false })
            ]);

            if (productosError) throw productosError;
            if (proveedoresError) throw proveedoresError;
            if (entradasError) throw entradasError;
            if (salidasError) throw salidasError;

            // Mapear campos de snake_case (BD) a camelCase (App) si es necesario, 
            // o ajustar la app para usar camelCase.
            // Para mantener compatibilidad con la app existente, transformamos las claves.

            const mapProductos = (data) => data.map(p => ({
                id: p.id,
                codigo: p.codigo,
                nombre: p.nombre,
                descripcion: p.descripcion,
                precio: Number(p.precio),
                stockActual: p.stock_actual,
                stockMinimo: p.stock_minimo,
                proveedorId: p.proveedor_id,
                categoria: p.categoria,
                fechaCreacion: p.fecha_creacion,
                fechaActualizacion: p.fecha_actualizacion
            }));

            const mapProveedores = (data) => data.map(p => ({
                id: p.id,
                nombre: p.nombre,
                contacto: p.contacto,
                telefono: p.telefono,
                email: p.email,
                direccion: p.direccion,
                fechaCreacion: p.fecha_creacion
            }));

            const mapEntradas = (data) => data.map(e => ({
                id: e.id,
                productoId: e.producto_id,
                proveedorId: e.proveedor_id,
                cantidad: e.cantidad,
                precioUnitario: Number(e.precio_unitario),
                observaciones: e.observaciones,
                fecha: e.fecha
            }));

            const mapSalidas = (data) => data.map(s => ({
                id: s.id,
                productoId: s.producto_id,
                cantidad: s.cantidad,
                motivo: s.motivo,
                observaciones: s.observaciones,
                fecha: s.fecha
            }));

            setProductos(mapProductos(productosData || []));
            setProveedores(mapProveedores(proveedoresData || []));
            setEntradas(mapEntradas(entradasData || []));
            setSalidas(mapSalidas(salidasData || []));

        } catch (error) {
            console.error('Error al cargar datos:', error);
            alert('Error al conectar con la base de datos. Revisa la consola.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // ===== PRODUCTOS =====
    const agregarProducto = async (producto) => {
        try {
            const nuevoProductoDB = {
                codigo: producto.codigo,
                nombre: producto.nombre,
                descripcion: producto.descripcion,
                precio: producto.precio,
                stock_actual: producto.stockActual,
                stock_minimo: producto.stockMinimo,
                proveedor_id: producto.proveedorId,
                categoria: producto.categoria
            };

            const { data, error } = await supabase
                .from('productos')
                .insert([nuevoProductoDB])
                .select()
                .single();

            if (error) throw error;

            // Recargar datos para asegurar consistencia
            await fetchData();
            return data;
        } catch (error) {
            console.error('Error al agregar producto:', error);
            throw error;
        }
    };

    const actualizarProducto = async (id, datosActualizados) => {
        try {
            // Preparamos objeto con claves snake_case si hay cambios
            const actualizacionDB = {};
            if (datosActualizados.codigo !== undefined) actualizacionDB.codigo = datosActualizados.codigo;
            if (datosActualizados.nombre !== undefined) actualizacionDB.nombre = datosActualizados.nombre;
            if (datosActualizados.descripcion !== undefined) actualizacionDB.descripcion = datosActualizados.descripcion;
            if (datosActualizados.precio !== undefined) actualizacionDB.precio = datosActualizados.precio;
            if (datosActualizados.stockActual !== undefined) actualizacionDB.stock_actual = datosActualizados.stockActual;
            if (datosActualizados.stockMinimo !== undefined) actualizacionDB.stock_minimo = datosActualizados.stockMinimo;
            if (datosActualizados.proveedorId !== undefined) actualizacionDB.proveedor_id = datosActualizados.proveedorId;
            if (datosActualizados.categoria !== undefined) actualizacionDB.categoria = datosActualizados.categoria;
            actualizacionDB.fecha_actualizacion = new Date().toISOString();

            const { error } = await supabase
                .from('productos')
                .update(actualizacionDB)
                .eq('id', id);

            if (error) throw error;
            await fetchData();
        } catch (error) {
            console.error('Error al actualizar producto:', error);
            throw error;
        }
    };

    const eliminarProducto = async (id) => {
        try {
            const { error } = await supabase
                .from('productos')
                .delete()
                .eq('id', id);

            if (error) throw error;
            await fetchData();
        } catch (error) {
            console.error('Error al eliminar producto:', error);
            throw error;
        }
    };

    const obtenerProductoPorId = (id) => {
        return productos.find(p => p.id === id);
    };

    // Esta función ahora es interna, usada por triggers o lógica de negocio
    // Pero la mantenemos para compatibilidad si la UI la llama directamente, aunque idealmente
    // las entradas/salidas actualizan el stock.
    // ACTUALIZACIÓN: En este diseño, agregaremos la lógica de actualización de stock
    // dentro de agregarEntrada y agregarSalida directamente en la BD o aqui.
    // Para simplificar y mantener la lógica aquí en el cliente (como estaba antes),
    // actualizaremos el producto explicitamente.
    const actualizarStockProductoLocal = async (id, nuevoStock) => {
        const { error } = await supabase
            .from('productos')
            .update({ stock_actual: nuevoStock, fecha_actualizacion: new Date().toISOString() })
            .eq('id', id);
        if (error) throw error;
    };

    // ===== PROVEEDORES =====
    const agregarProveedor = async (proveedor) => {
        try {
            const { error } = await supabase
                .from('proveedores')
                .insert([proveedor]);

            if (error) throw error;
            await fetchData();
        } catch (error) {
            console.error('Error al agregar proveedor:', error);
            throw error;
        }
    };

    const actualizarProveedor = async (id, datosActualizados) => {
        try {
            const { error } = await supabase
                .from('proveedores')
                .update(datosActualizados)
                .eq('id', id);

            if (error) throw error;
            await fetchData();
        } catch (error) {
            console.error('Error al actualizar proveedor:', error);
            throw error;
        }
    };

    const eliminarProveedor = async (id) => {
        try {
            const { error } = await supabase
                .from('proveedores')
                .delete()
                .eq('id', id);

            if (error) throw error;
            await fetchData();
        } catch (error) {
            console.error('Error al eliminar proveedor:', error);
            throw error;
        }
    };

    const obtenerProveedorPorId = (id) => {
        return proveedores.find(p => p.id === id);
    };

    // ===== ENTRADAS =====
    const agregarEntrada = async (entrada) => {
        try {
            const nuevaEntradaDB = {
                producto_id: entrada.productoId,
                proveedor_id: entrada.proveedorId,
                cantidad: entrada.cantidad,
                precio_unitario: entrada.precioUnitario,
                observaciones: entrada.observaciones
            };

            const { error } = await supabase
                .from('entradas')
                .insert([nuevaEntradaDB]);

            if (error) throw error;

            // Actualizar stock del producto
            const producto = obtenerProductoPorId(entrada.productoId);
            if (producto) {
                const nuevoStock = producto.stockActual + entrada.cantidad;
                await actualizarStockProductoLocal(entrada.productoId, nuevoStock);
            }

            await fetchData();
        } catch (error) {
            console.error('Error al agregar entrada:', error);
            throw error;
        }
    };

    const obtenerEntradasPorProducto = (productoId) => {
        return entradas.filter(e => e.productoId === productoId);
    };

    // ===== SALIDAS =====
    const agregarSalida = async (salida) => {
        try {
            const nuevaSalidaDB = {
                producto_id: salida.productoId,
                cantidad: salida.cantidad,
                motivo: salida.motivo,
                observaciones: salida.observaciones
            };

            const { error } = await supabase
                .from('salidas')
                .insert([nuevaSalidaDB]);

            if (error) throw error;

            // Actualizar stock del producto (restar)
            const producto = obtenerProductoPorId(salida.productoId);
            if (producto) {
                const nuevoStock = producto.stockActual - salida.cantidad;
                await actualizarStockProductoLocal(salida.productoId, nuevoStock);
            }

            await fetchData();
        } catch (error) {
            console.error('Error al agregar salida:', error);
            throw error;
        }
    };

    const obtenerSalidasPorProducto = (productoId) => {
        return salidas.filter(s => s.productoId === productoId);
    };

    // ===== ESTADÍSTICAS =====
    const obtenerEstadisticas = () => {
        const totalProductos = productos.length;
        const totalProveedores = proveedores.length;
        const valorInventario = productos.reduce((total, p) => total + (p.precio * p.stockActual), 0);
        const productosStockBajo = productos.filter(p => p.stockActual <= p.stockMinimo).length;

        const entradasMes = entradas.filter(e => {
            const fecha = new Date(e.fecha);
            const ahora = new Date();
            return fecha.getMonth() === ahora.getMonth() && fecha.getFullYear() === ahora.getFullYear();
        }).length;

        const salidasMes = salidas.filter(s => {
            const fecha = new Date(s.fecha);
            const ahora = new Date();
            return fecha.getMonth() === ahora.getMonth() && fecha.getFullYear() === ahora.getFullYear();
        }).length;

        return {
            totalProductos,
            totalProveedores,
            valorInventario,
            productosStockBajo,
            entradasMes,
            salidasMes,
        };
    };

    const obtenerProductosStockBajo = () => {
        return productos.filter(p => p.stockActual <= p.stockMinimo);
    };

    const value = {
        // Estado
        productos,
        proveedores,
        entradas,
        salidas,
        loading,

        // Productos
        agregarProducto,
        actualizarProducto,
        eliminarProducto,
        obtenerProductoPorId,

        // Proveedores
        agregarProveedor,
        actualizarProveedor,
        eliminarProveedor,
        obtenerProveedorPorId,

        // Entradas
        agregarEntrada,
        obtenerEntradasPorProducto,

        // Salidas
        agregarSalida,
        obtenerSalidasPorProducto,

        // Estadísticas
        obtenerEstadisticas,
        obtenerProductosStockBajo,
    };

    return (
        <InventarioContext.Provider value={value}>
            {children}
        </InventarioContext.Provider>
    );
};
