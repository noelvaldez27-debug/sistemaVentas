import { useState, useEffect } from 'react';
import { useInventario } from '../../hooks/useInventario';
import Input from '../common/Input';
import Button from '../common/Button';
import Alert from '../common/Alert';
import { validarProveedor } from '../../utils/validations';

const ProveedorForm = ({ proveedor, onClose }) => {
    const { agregarProveedor, actualizarProveedor } = useInventario();
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState(null);

    const [formData, setFormData] = useState({
        nombre: '',
        contacto: '',
        telefono: '',
        email: '',
        direccion: '',
    });

    useEffect(() => {
        if (proveedor) {
            setFormData(proveedor);
        }
    }, [proveedor]);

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

        const { valido, errores: erroresValidacion } = validarProveedor(formData);

        if (!valido) {
            setErrores(erroresValidacion);
            return;
        }

        try {
            if (proveedor) {
                actualizarProveedor(proveedor.id, formData);
                setMensaje({ tipo: 'success', texto: 'Proveedor actualizado exitosamente' });
            } else {
                agregarProveedor(formData);
                setMensaje({ tipo: 'success', texto: 'Proveedor creado exitosamente' });
            }

            setTimeout(() => {
                onClose();
            }, 1000);
        } catch (error) {
            setMensaje({ tipo: 'danger', texto: 'Error al guardar el proveedor' });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="proveedor-form">
            {mensaje && (
                <Alert type={mensaje.tipo} message={mensaje.texto} />
            )}

            <Input
                label="Nombre de la Empresa"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                error={errores.nombre}
                required
                placeholder="Nombre del proveedor"
            />

            <Input
                label="Persona de Contacto"
                name="contacto"
                value={formData.contacto}
                onChange={handleChange}
                error={errores.contacto}
                required
                placeholder="Nombre del contacto"
            />

            <div className="grid-2">
                <Input
                    label="Teléfono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    error={errores.telefono}
                    placeholder="+1 234 567 8900"
                />

                <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errores.email}
                    placeholder="contacto@proveedor.com"
                />
            </div>

            <Input
                label="Dirección"
                name="direccion"
                type="textarea"
                value={formData.direccion}
                onChange={handleChange}
                placeholder="Dirección completa del proveedor"
            />

            <div className="form-actions">
                <Button type="button" variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>
                <Button type="submit" variant="success">
                    {proveedor ? 'Actualizar' : 'Crear'} Proveedor
                </Button>
            </div>
        </form>
    );
};

export default ProveedorForm;
