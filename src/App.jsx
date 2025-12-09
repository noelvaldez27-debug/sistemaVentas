import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { InventarioProvider } from './context/InventarioContext';
import Layout from './components/common/Layout';
import Dashboard from './components/dashboard/Dashboard';
import ProductosList from './components/productos/ProductosList';
import ProveedoresList from './components/proveedores/ProveedoresList';
import EntradasList from './components/entradas/EntradasList';
import SalidasList from './components/salidas/SalidasList';

function App() {
  return (
    <InventarioProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="productos" element={<ProductosList />} />
            <Route path="proveedores" element={<ProveedoresList />} />
            <Route path="entradas" element={<EntradasList />} />
            <Route path="salidas" element={<SalidasList />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </InventarioProvider>
  );
}

export default App;
