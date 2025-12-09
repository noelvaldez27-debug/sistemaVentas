import { useState } from 'react';
import { useInventario } from '../../hooks/useInventario';
import Input from '../common/Input';
import Button from '../common/Button';
import Alert from '../common/Alert';
import { validarSalida } from '../../utils/validations';

const SalidaForm = ({ onClose }) => {
    const { agregarSalida, productos, obtenerProductoPorId } = useInventario();
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState(null);

    const [formData, setFormData] = useState({
        productoId: '',
        cantidad: '',
        motivo: '',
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
        };

        const producto = obtenerProductoPorId(formData.productoId);
        const stockActual = producto ? producto.stockActual : 0;

        const { valido, errores: erroresValidacion } = validarSalida(datosValidar, stockActual);

        if (!valido) {
            setErrores(erroresValidacion);
            return;
        }

        try {
            agregarSalida(datosValidar);
            setMensaje({ tipo: 'success', texto: 'Salida registrada exitosamente' });

            setTimeout(() => {
                onClose();
            }, 1000);
        } catch (error) {
            setMensaje({ tipo: 'danger', texto: 'Error al registrar la salida' });
        }
    };

    const opcionesProductos = productos.map((p) => ({
        value: p.id,
        label: `${p.codigo} - ${p.nombre} (Stock: ${p.stockActual})`,
    }));

    const productoSeleccionado = obtenerProductoPorId(formData.productoId);

    return (
        <form onSubmit={handleSubmit} className="salida-form">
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

            {productoSeleccionado && (
                <Alert
                    type="info"
                    message={`Stock disponible: ${productoSeleccionado.stockActual} unidades`}
                />
            )}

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
                    max={productoSeleccionado ? productoSeleccionado.stockActual : undefined}
                    placeholder="0"
                />

                <Input
                    label="Motivo"
                    name="motivo"
                    type="select"
                    value={formData.motivo}
                    onChange={handleChange}
                    error={errores.motivo}
                    options={[
                        { value: 'Venta', label: 'Venta' },
                        { value: 'Merma', label: 'Merma' },
                        { value: 'Donación', label: 'Donación' },
                        { value: 'Devolución', label: 'Devolución' },
                        { value: 'Uso interno', label: 'Uso interno' },
                        { value: 'Otro', label: 'Otro' },
                    ]}
                    required
                    placeholder="Seleccionar motivo"
                />
            </div>

            <Input
                label="Observaciones"
                name="observaciones"
                type="textarea"
                value={formData.observaciones}
                onChange={handleChange}
                placeholder="Notas adicionales sobre esta salida"
            />

            <div className="form-actions">
                <Button type="button" variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>
                <Button type="submit" variant="danger">
                    Registrar Salida
                </Button>
            </div>
        </form>
    );
};

export default SalidaForm;
