import axios from 'axios'
import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";

import { FaXmark } from 'react-icons/fa6';
import { FaPencil } from 'react-icons/fa6';
import { FaEye } from 'react-icons/fa6';

const baseURL = "http://127.0.0.1:8000/products/dashboard/";

function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get(baseURL)
      .then((response) => setData(response.data.products))
    }, []);

  const handleDelete = (id) => {
    if (!window.confirm("¿Seguro que quieres eliminar este producto?")) return;

    axios
      .delete(`http://127.0.0.1:8000/products/${id}`)
      .then(() => {
        setData((prevData) => prevData.filter((product) => product.id !== id));
      })
      .catch(() => {
        alert("Hubo un error al eliminar el producto.");
      });
  };

  return (
    <div className='lg:px-32 md:px-16 px-4 pb-10'>
      <h1 className='py-4 mx-auto text-center text-[48px]'>Mis productos</h1>
      <div className='p-4'>
        <Link className='inline-block py-4 px-6 rounded-lg bg-amber-200' to="/new">+ Agregar Producto</Link>
      </div>

      <div>
        <table className='w-full table-auto text-[14px]'>
          <thead>
            <tr className='text-left bg-amber-100'>
              <th className='p-2 text-center'>ID</th>
              <th className='p-2'>Nombre Producto</th>
              <th className='p-2'>Marca</th>
              <th className='p-2'>Medidas</th>
              <th className='p-2'>Peso</th>
              <th className='p-2 text-center'>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.map((product) => (
            <tr key={product.id} className='odd:bg-gray-100 even:bg-gray-200'>
              <td className='px-2 text-center'>{product.id}</td>
              <td className='px-2'>{product.product_name}</td>
              <td className='px-2'>{product.brand}</td>
              <td className='px-2'>
                <p>Alto: {product.height} cm</p>
                <p>Largo: {product.length} cm</p>
                <p>Ancho: {product.width} cm</p>
              </td>
              <td className='px-2'>{product.weight} kg</td>
              <td className='grid grid-flow-col justify-center-safe gap-2 content-center h-20'>
                <Link to={`/view/${product.id}`}>
                  <FaEye className='text-[30px] p-[4px] bg-blue-200 hover:bg-blue-300 rounded-lg'></FaEye>
                </Link>
                <Link to={`/update/${product.id}`}>
                  <FaPencil className='text-[30px] p-[4px] bg-lime-400 hover:bg-lime-500 rounded-lg'></FaPencil>
                </Link>
                <button onClick={() => handleDelete(product.id)}>
                  <FaXmark className='text-[30px] p-[4px] bg-red-500 hover:bg-red-700 rounded-lg'></FaXmark>
                </button>
              </td>
            </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
