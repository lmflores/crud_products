import axios from 'axios'
import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";

function ViewProduct() {
    const { id } = useParams();
    const [data, setData] = useState([]);

    useEffect(() => {
        axios
        .get(`http://127.0.0.1:8000/products/${id}/`)
        .then((response) => setData(response.data.product))
    }, [id]);

    return(
        <div className="lg:px-32 md:px-16 px-4 pb-10">
            <h1 className="py-4 mx-auto text-center text-[48px]">Ver producto</h1>

            <div className="bg-amber-200 grid md:grid-cols-4 items-center gap-2 md:gap-7 p-8">
                <p className="px-2">Id</p>
                <p className="bg-white p-2 min-h-10 md:col-span-3 md:col-end-5">{data.id}</p>
                <p className="px-2">Nombre del Producto</p>
                <p className="bg-white p-2 min-h-10 md:col-span-3 md:col-end-5">{data.product_name}</p>
                <p className="px-2">Marca</p>
                <p className="bg-white p-2 min-h-10 md:col-span-3 md:col-end-5">{data.brand}</p>
                <p className="px-2">Categoría</p>
                <p className="bg-white p-2 min-h-10 md:col-span-3 md:col-end-5">{data.category}</p>
                <p className="px-2">Descripción</p>
                <p className="bg-white p-2 min-h-10 md:col-span-3 md:col-end-5">{data.description}</p>
                <p className="px-2">URL de la Imagen</p>
                <p className="bg-white p-2 min-h-10 md:col-span-3 md:col-end-5">{data.url_image}</p>
                <div className="grid grid-flow-col grid-rows-2 gap-x-2 md:gap-x-5 md:col-span-4 md:col-end-5 md:py-2">
                    <p className="px-2">Alto</p>
                    <p className="bg-white p-2 min-h-10">{data.height} cm</p>
                    <p className="px-2">Largo</p>
                    <p className="bg-white p-2 min-h-10">{data.length} cm</p>
                    <p className="px-2">Ancho</p>
                    <p className="bg-white p-2 min-h-10">{data.width} cm</p>
                </div>
                <p className="px-2">Peso</p>
                <p className="bg-white p-2 min-h-10 md:col-span-3 md:col-end-5">{data.weight} kg</p>
            </div>
        </div>
    );
}

export default ViewProduct;