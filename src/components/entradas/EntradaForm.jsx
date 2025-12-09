import { useState } from 'react';
import { useInventario } from '../../hooks/useInventario';
import Input from '../common/Input';
import Button from '../common/Button';
import Alert from '../common/Alert';
import { validarEntrada } from '../../utils/validations';

const EntradaForm = ({ onClose }) => {
    const { agregarEntrada, productos, proveedores } = useInventario();
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState(null);

    const [formData, setFormData] = useState({
        productoId: '',
        cantidad: '',
        precioUnitario: '',
        proveedorId: '',
        observaciones: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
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

        const datosValidar = {
            ...formData,
            cantidad: parseInt(formData.cantidad) || 0,
            precioUnitario: parseFloat(formData.precioUnitario) || 0,
        };

        const { valido, errores: erroresValidacion } = validarEntrada(datosValidar);

        if (!valido) {
            setErrores(erroresValidacion);
            return;
        }

        try {
            agregarEntrada(datosValidar);
            setMensaje({ tipo: 'success', texto: 'Entrada registrada exitosamente' });

            setTimeout(() => {
                onClose();
            }, 1000);
        } catch (error) {
            setMensaje({ tipo: 'danger', texto: 'Error al registrar la entrada' });
        }
    };

    const opcionesProductos = productos.map((p) => ({
        value: p.id,
        label: `${p.codigo} - ${p.nombre}`,
    }));

    const opcionesProveedores = proveedores.map((p) => ({
        value: p.id,
        label: p.nombre,
    }));

    return (
        <form onSubmit={handleSubmit} className="entrada-form">
            {mensaje && (
                <Alert type={mensaje.tipo} message={mensaje.texto} />
            )}

            <Input
                label="Producto"
                name="productoId"
                type="select"
                value={formData.productoId}
                onChange={handleChange}
                error={errores.productoId}
                options={opcionesProductos}
                required
                placeholder="Seleccionar producto"
            />

            <Input
                label="Proveedor"
                name="proveedorId"
                type="select"
                value={formData.proveedorId}
                onChange={handleChange}
                error={errores.proveedorId}
                options={opcionesProveedores}
                required
                placeholder="Seleccionar proveedor"
            />

            <div className="grid-2">
                <Input
                    label="Cantidad"
                    name="cantidad"
                    type="number"
                    value={formData.cantidad}
                    onChange={handleChange}
                    error={errores.cantidad}
                    required
                    min="1"
                    placeholder="0"
                />

                <Input
                    label="Precio Unitario"
                    name="precioUnitario"
                    type="number"
                    value={formData.precioUnitario}
                    onChange={handleChange}
                    error={errores.precioUnitario}
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                />
            </div>

            <Input
                label="Observaciones"
                name="observaciones"
                type="textarea"
                value={formData.observaciones}
                onChange={handleChange}
                placeholder="Notas adicionales sobre esta entrada"
            />

            <div className="form-actions">
                <Button type="button" variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>
                <Button type="submit" variant="success">
                    Registrar Entrada
                </Button>
            </div>
        </form>
    );
};

export default EntradaForm;
