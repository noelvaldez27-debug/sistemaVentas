import { useState } from 'react';
import { useInventario } from '../../hooks/useInventario';
import Button from '../common/Button';
import Table from '../common/Table';
import Modal from '../common/Modal';
import SalidaForm from './SalidaForm';
import { formatearNumero, formatearFecha } from '../../utils/formatters';

const SalidasList = () => {
    const { salidas, productos } = useInventario();
    const [modalAbierto, setModalAbierto] = useState(false);

    const handleNuevaSalida = () => {
        setModalAbierto(true);
    };

    const handleCerrarModal = () => {
        setModalAbierto(false);
    };

    const obtenerNombreProducto = (productoId) => {
        const producto = productos.find(p => p.id === productoId);
        return producto ? producto.nombre : 'Producto no encontrado';
    };

    const salidasOrdenadas = [...salidas].sort((a, b) =>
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
            header: 'Cantidad',
            render: (row) => (
                <span className="badge badge-danger">
                    -{formatearNumero(row.cantidad)}
                </span>
            ),
        },
        {
            header: 'Motivo',
            accessor: 'motivo',
        },
        {
            header: 'Observaciones',
            render: (row) => row.observaciones || '-',
        },
    ];

    return (
        <div className="salidas-list">
            <div className="page-header">
                <div>
                    <h1>Salidas de Stock</h1>
                    <p className="text-muted">Registro de salidas de mercancía</p>
                </div>
                <Button variant="danger" onClick={handleNuevaSalida}>
                    ➕ Nueva Salida
                </Button>
            </div>

            <Table
                columns={columns}
                data={salidasOrdenadas}
                emptyMessage="No hay salidas registradas"
            />

            <Modal
                isOpen={modalAbierto}
                onClose={handleCerrarModal}
                title="Nueva Salida de Stock"
                size="medium"
            >
                <SalidaForm onClose={handleCerrarModal} />
            </Modal>
        </div>
    );
};

export default SalidasList;
