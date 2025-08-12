import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from     './pages/Dashboard';
import AddProduct from    './pages/AddProduct';
import ViewProduct from   './pages/ViewProduct';
import ModifyProduct from './pages/ModifyProduct';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/new" element={<AddProduct />} />
        <Route path="/view/:id" element={<ViewProduct />} />
        <Route path="/update/:id" element={<ModifyProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;