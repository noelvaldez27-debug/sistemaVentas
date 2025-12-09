import { useState } from 'react';
import { useInventario } from '../../hooks/useInventario';
import Button from '../common/Button';
import Table from '../common/Table';
import Modal from '../common/Modal';
import ProductoForm from './ProductoForm';
import { formatearMoneda, formatearNumero, formatearFechaCorta } from '../../utils/formatters';
import './ProductosList.css';

const ProductosList = () => {
    const { productos, eliminarProducto, proveedores } = useInventario();
    const [modalAbierto, setModalAbierto] = useState(false);
    const [productoEditar, setProductoEditar] = useState(null);
    const [busqueda, setBusqueda] = useState('');

    const handleNuevoProducto = () => {
        setProductoEditar(null);
        setModalAbierto(true);
    };

    const handleEditarProducto = (producto) => {
        setProductoEditar(producto);
        setModalAbierto(true);
    };

    const handleEliminarProducto = (id) => {
        if (window.confirm('¿Estás seguro de eliminar este producto?')) {
            eliminarProducto(id);
        }
    };

    const handleCerrarModal = () => {
        setModalAbierto(false);
        setProductoEditar(null);
    };

    const productosFiltrados = productos.filter((producto) =>
        producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        producto.codigo.toLowerCase().includes(busqueda.toLowerCase())
    );

    const obtenerNombreProveedor = (proveedorId) => {
        const proveedor = proveedores.find(p => p.id === proveedorId);
        return proveedor ? proveedor.nombre : 'Sin proveedor';
    };

    const columns = [
        {
            header: 'Código',
            accessor: 'codigo',
        },
        {
            header: 'Nombre',
            accessor: 'nombre',
        },
        {
            header: 'Proveedor',
            render: (row) => obtenerNombreProveedor(row.proveedorId),
        },
        {
            header: 'Precio',
            render: (row) => formatearMoneda(row.precio),
        },
        {
            header: 'Stock Actual',
            render: (row) => {
                const esStockBajo = row.stockActual <= row.stockMinimo;
                return (
                    <span className={`badge ${esStockBajo ? 'badge-warning' : 'badge-success'}`}>
                        {formatearNumero(row.stockActual)}
                    </span>
                );
            },
        },
        {
            header: 'Stock Mínimo',
            render: (row) => formatearNumero(row.stockMinimo),
        },
        {
            header: 'Acciones',
            render: (row) => (
                <div className="acciones-cell">
                    <Button
                        variant="secondary"
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleEditarProducto(row);
                        }}
                    >
                        ✏️ Editar
                    </Button>
                    <Button
                        variant="danger"
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleEliminarProducto(row.id);
                        }}
                    >
                        🗑️ Eliminar
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="productos-list">
            <div className="page-header">
                <div>
                    <h1>Productos</h1>
                    <p className="text-muted">Gestión de productos del inventario</p>
                </div>
                <Button variant="primary" onClick={handleNuevoProducto}>
                    ➕ Nuevo Producto
                </Button>
            </div>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Buscar por nombre o código..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="search-input"
                />
            </div>

            <Table
                columns={columns}
                data={productosFiltrados}
                emptyMessage="No hay productos registrados"
            />

            <Modal
                isOpen={modalAbierto}
                onClose={handleCerrarModal}
                title={productoEditar ? 'Editar Producto' : 'Nuevo Producto'}
                size="large"
            >
                <ProductoForm
                    producto={productoEditar}
                    onClose={handleCerrarModal}
                />
            </Modal>
        </div>
    );
};

export default ProductosList;
