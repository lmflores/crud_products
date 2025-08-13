import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ModifyProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    product_name: "",
    brand: "",
    category: "",
    description: "",
    url_image: "",
    height: 1,
    length: 1,
    width: 1,
    weight: 0.001,
  });

  //GET obtencion datos base de datos
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/products/${id}/`)
      .then((response) => {
        setFormData(response.data.product);
      })
      .catch((err) => console.error(err));
  }, [id]);

  //Manejo de cambios input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //Actualizar datos con PATCH
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .patch(`http://127.0.0.1:8000/products/${id}/`, formData)
      .then(() => {
        alert("Producto actualizado");
        navigate("/");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="lg:px-32 md:px-16 px-4 pb-10">
      <h1 className="py-4 mx-auto text-center text-[48px]">Editar productos</h1>

      <form
        className="bg-amber-200 grid md:grid-cols-4 gap-y-3 md:gap-8 p-8 items-center"
        onSubmit={handleSubmit}
      >
        <p>Nombre del Producto</p>
        <input
          className="p-2 bg-white md:col-span-3 md:col-end-5 rounded-r-lg"
          name="product_name"
          placeholder="Nombre del producto"
          value={formData.product_name}
          onChange={handleChange}
          required
          minLength={3}
          maxLength={100}
        />
        <p>Marca</p>
        <input
          className="p-2 bg-white md:col-span-3 md:col-end-5 rounded-r-lg"
          name="brand"
          placeholder="Marca"
          value={formData.brand}
          onChange={handleChange}
          required
          minLength={2}
          maxLength={50}
        />
        <p>Categoría</p>
        <input
          className="p-2 bg-white md:col-span-3 md:col-end-5 rounded-r-lg"
          name="category"
          placeholder="Categoría"
          value={formData.category}
          onChange={handleChange}
          required
          minLength={2}
          maxLength={80}
        />
        <p>Descripción</p>
        <textarea
          className="p-2 bg-white md:col-span-3 md:col-end-5 min-h-52 md:min-h-36 lg:min-h-24 resize-none rounded-r-lg"
          name="description"
          placeholder="Descripción"
          value={formData.description || ""}
          onChange={handleChange}
          maxLength={255}
        />
        <p>URL de la Imagen</p>
        <input
          className="p-2 bg-white md:col-span-3 md:col-end-5 rounded-r-lg"
          name="url_image"
          placeholder="URL de la imagen"
          value={formData.url_image || ""}
          onChange={handleChange}
          maxLength={500}
        />
        <p>Altura (cm)</p>
        <input
          className="p-2 bg-white md:col-span-3 md:col-end-5 rounded-r-lg"
          type="number"
          name="height"
          placeholder="Altura"
          value={formData.height}
          onChange={handleChange}
          min={1}
          max={32767}
          required
        />
        <p>Largo (cm)</p>
        <input
          className="p-2 bg-white md:col-span-3 md:col-end-5 rounded-r-lg"
          type="number"
          name="length"
          placeholder="Largo"
          value={formData.length}
          onChange={handleChange}
          min={1}
          max={32767}
          required
        />
        <p>Ancho (cm)</p>
        <input
          className="p-2 bg-white md:col-span-3 md:col-end-5 rounded-r-lg"
          type="number"
          name="width"
          placeholder="Ancho"
          value={formData.width}
          onChange={handleChange}
          min={1}
          max={32767}
          required
        />
        <p>Peso (Kg)</p>
        <input
          className="p-2 bg-white md:col-span-3 md:col-end-5 rounded-r-lg"
          type="number"
          step="0.001"
          name="weight"
          placeholder="Peso"
          value={formData.weight}
          onChange={handleChange}
          min={0.001}
          max={999.999}
          required
        />

        <button
          className="bg-red-400 py-4 mt-5 rounded-full md:col-3 hover:bg-red-500 focus:outline-2 focus:outline-black"
          type="button"
          onClick={() => {
            const confirmCancel = window.confirm(
              "¿Seguro que quieres cancelar los cambios?"
            );
            if (confirmCancel) {
              navigate("/");
            }
          }}
        >
          Cancelar
        </button>

        <button
          className="bg-yellow-300 py-4 mt-5 rounded-full md:col-4 hover:bg-amber-300 focus:outline-2 focus:outline-black"
          type="submit"
          formMethod="post"
        >
          Guardar Cambios
        </button>
      </form>
    </div>
  );
}

export default ModifyProduct;
