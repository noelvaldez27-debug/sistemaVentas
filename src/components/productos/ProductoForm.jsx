import { useState, useEffect } from 'react';
import { useInventario } from '../../hooks/useInventario';
import Input from '../common/Input';
import Button from '../common/Button';
import Alert from '../common/Alert';
import { validarProducto } from '../../utils/validations';

const ProductoForm = ({ producto, onClose }) => {
    const { agregarProducto, actualizarProducto, proveedores } = useInventario();
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState(null);

    const [formData, setFormData] = useState({
        codigo: '',
        nombre: '',
        descripcion: '',
        precio: '',
        stockActual: '',
        stockMinimo: '',
        proveedorId: '',
        categoria: '',
    });

    useEffect(() => {
        if (producto) {
            setFormData(producto);
        }
    }, [producto]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
        // Limpiar error del campo al escribir
        if (errores[name]) {
            setErrores({
                ...errores,
                [name]: null,
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMensaje(null);

        // Convertir valores numéricos
        const datosValidar = {
            ...formData,
            precio: parseFloat(formData.precio) || 0,
            stockActual: parseInt(formData.stockActual) || 0,
            stockMinimo: parseInt(formData.stockMinimo) || 0,
        };

        const { valido, errores: erroresValidacion } = validarProducto(datosValidar);

        if (!valido) {
            setErrores(erroresValidacion);
            return;
        }

        try {
            if (producto) {
                actualizarProducto(producto.id, datosValidar);
                setMensaje({ tipo: 'success', texto: 'Producto actualizado exitosamente' });
            } else {
                agregarProducto(datosValidar);
                setMensaje({ tipo: 'success', texto: 'Producto creado exitosamente' });
            }

            setTimeout(() => {
                onClose();
            }, 1000);
        } catch (error) {
            setMensaje({ tipo: 'danger', texto: 'Error al guardar el producto' });
        }
    };

    const opcionesProveedores = proveedores.map((p) => ({
        value: p.id,
        label: p.nombre,
    }));

    return (
        <form onSubmit={handleSubmit} className="producto-form">
            {mensaje && (
                <Alert type={mensaje.tipo} message={mensaje.texto} />
            )}

            <div className="grid-2">
                <Input
                    label="Código"
                    name="codigo"
                    value={formData.codigo}
                    onChange={handleChange}
                    error={errores.codigo}
                    required
                    placeholder="Ej: PROD-001"
                />

                <Input
                    label="Nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    error={errores.nombre}
                    required
                    placeholder="Nombre del producto"
                />
            </div>

            <Input
                label="Descripción"
                name="descripcion"
                type="textarea"
                value={formData.descripcion}
                onChange={handleChange}
                placeholder="Descripción detallada del producto"
            />

            <div className="grid-2">
                <Input
                    label="Proveedor"
                    name="proveedorId"
                    type="select"
                    value={formData.proveedorId}
                    onChange={handleChange}
                    options={opcionesProveedores}
                    placeholder="Seleccionar proveedor"
                />

                <Input
                    label="Categoría"
                    name="categoria"
                    value={formData.categoria}
                    onChange={handleChange}
                    placeholder="Ej: Electrónica, Alimentos, etc."
                />
            </div>

            <div className="grid-3">
                <Input
                    label="Precio"
                    name="precio"
                    type="number"
                    value={formData.precio}
                    onChange={handleChange}
                    error={errores.precio}
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                />

                <Input
                    label="Stock Actual"
                    name="stockActual"
                    type="number"
                    value={formData.stockActual}
                    onChange={handleChange}
                    error={errores.stockActual}
                    required
                    min="0"
                    placeholder="0"
                />

                <Input
                    label="Stock Mínimo"
                    name="stockMinimo"
                    type="number"
                    value={formData.stockMinimo}
                    onChange={handleChange}
                    error={errores.stockMinimo}
                    required
                    min="0"
                    placeholder="0"
                />
            </div>

            <div className="form-actions">
                <Button type="button" variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>
                <Button type="submit" variant="success">
                    {producto ? 'Actualizar' : 'Crear'} Producto
                </Button>
            </div>
        </form>
    );
};

export default ProductoForm;
