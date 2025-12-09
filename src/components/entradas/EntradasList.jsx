import { useState } from 'react';
import { useInventario } from '../../hooks/useInventario';
import Button from '../common/Button';
import Table from '../common/Table';
import Modal from '../common/Modal';
import EntradaForm from './EntradaForm';
import { formatearMoneda, formatearNumero, formatearFecha } from '../../utils/formatters';

const EntradasList = () => {
    const { entradas, productos, proveedores } = useInventario();
    const [modalAbierto, setModalAbierto] = useState(false);

    const handleNuevaEntrada = () => {
        setModalAbierto(true);
    };

    const handleCerrarModal = () => {
        setModalAbierto(false);
    };

    const obtenerNombreProducto = (productoId) => {
        const producto = productos.find(p => p.id === productoId);
        return producto ? producto.nombre : 'Producto no encontrado';
    };

    const obtenerNombreProveedor = (proveedorId) => {
        const proveedor = proveedores.find(p => p.id === proveedorId);
        return proveedor ? proveedor.nombre : 'Sin proveedor';
    };

    const entradasOrdenadas = [...entradas].sort((a, b) =>
        new Date(b.fecha) - new Date(a.fecha)
    );

    const columns = [
        {
            header: 'Fecha',
            render: (row) => formatearFecha(row.fecha),
        },
        {
            header: 'Producto',
            render: (row) => obtenerNombreProducto(row.productoId),
        },
        {
            header: 'Proveedor',
            render: (row) => obtenerNombreProveedor(row.proveedorId),
        },
        {
            header: 'Cantidad',
            render: (row) => (
                <span className="badge badge-success">
                    +{formatearNumero(row.cantidad)}
                </span>
            ),
        },
        {
            header: 'Precio Unitario',
            render: (row) => formatearMoneda(row.precioUnitario),
        },
        {
            header: 'Total',
            render: (row) => formatearMoneda(row.cantidad * row.precioUnitario),
        },
        {
            header: 'Observaciones',
            render: (row) => row.observaciones || '-',
        },
    ];

    return (
        <div className="entradas-list">
            <div className="page-header">
                <div>
                    <h1>Entradas de Stock</h1>
                    <p className="text-muted">Registro de ingresos de mercancía</p>
                </div>
                <Button variant="success" onClick={handleNuevaEntrada}>
                    ➕ Nueva Entrada
                </Button>
            </div>

            <Table
                columns={columns}
                data={entradasOrdenadas}
                emptyMessage="No hay entradas registradas"
            />

            <Modal
                isOpen={modalAbierto}
                onClose={handleCerrarModal}
                title="Nueva Entrada de Stock"
                size="medium"
            >
                <EntradaForm onClose={handleCerrarModal} />
            </Modal>
        </div>
    );
};

export default EntradasList;
