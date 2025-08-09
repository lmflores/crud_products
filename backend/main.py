from fastapi import FastAPI, HTTPException, status, Depends
from fastapi.middleware.cors import CORSMiddleware
from models import (Products, 
                    MessageResponse, 
                    ProductDashboardResponse, 
                    ProductsListDashboardResponse, 
                    ProductsListRespose, 
                    ProductResponse)
from database import get_db
from tags import Tags

app = FastAPI()

app.title = "API Products"
app.version = "0.1.2"

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- GET -------------------- #

@app.get("/products/", response_model=ProductsListRespose, tags=[Tags.products])
def get_products(db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM products LIMIT 10")
    products = cursor.fetchall()

    if not products:
        raise HTTPException(status_code=404, detail="No hay productos registrados")
    
    return{
        "message": "Los datos fueron obtenidos satisfactoriamente", 
        "products": products
        }

@app.get("/products/dashboard/", response_model=ProductsListDashboardResponse, tags=[Tags.products])
def get_products_dashboard(db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT id, product_name, brand, height, length, width, weight 
        FROM products LIMIT 10;""")
    products = cursor.fetchall()

    if not products:
        raise HTTPException(status_code=404, detail="No hay productos registrados")

    return{
        "message": "Los datos fueron obtenidos satisfactoriamente", 
        "products": products
        }

@app.get("/products/{id}/", response_model=ProductResponse, tags=[Tags.products])
def get_product(id: int, db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM products WHERE id = %s", (id,))
    product = cursor.fetchone()

    if product is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    
    return{
        "message": f"El producto se encontró correctamente",
        "product": product
    }

@app.get("/products/dashboard/{id}/", response_model=ProductDashboardResponse, tags=[Tags.products])
def get_product_dashboard(id: int, db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT id, product_name, brand, height, length, width, weight 
        FROM products 
        WHERE id = %s
    """, (id,))
    product = cursor.fetchone()

    if product is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    
    return{
        "message": f"El producto se encontró correctamente",
        "product": product
    }

# --------------- POST -------------------- #

@app.post("/products/", status_code=status.HTTP_201_CREATED, response_model=MessageResponse, tags=[Tags.products])
def add_product(product: Products, db=Depends(get_db)):
    cursor = db.cursor()
    query = ("INSERT INTO products (product_name, brand, category, description, url_image, height, length, width, weight) "
                "VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)")
    values = (
        product.product_name,
        product.brand,
        product.category,
        product.description,
        product.url_image,
        product.height,
        product.length,
        product.width,
        product.weight,
    )
    cursor.execute(query, values)
    return {
        "message": f"El producto {product.product_name} ha sido creado correctamente"
    }

# -------------- PATCH -------------------- #

@app.patch("/products/{id}/", response_model=MessageResponse, tags=[Tags.products])
def update_product(id: int, product: Products, db=Depends(get_db)):
    cursor = db.cursor()
    update_data = product.model_dump(exclude_unset=True)

    if not update_data:
        raise HTTPException(status_code=400, detail="No se proporcionaron campos a actualizar.")
    
    set_clause = ", ".join(f"{key} = %s" for key in update_data)
    values = list(update_data.values())

    query = f"UPDATE products SET {set_clause} WHERE id = %s"
    values.append(id)

    cursor.execute(query, values)

    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    
    return {"message": "Producto actualizado correctamente"}

# -------------- DELETE ------------------- #

@app.delete("/products/{id}/",response_model=MessageResponse, tags=[Tags.products])
def delete_product(id: int, db=Depends(get_db)):
    cursor = db.cursor()
    cursor.execute("DELETE FROM products WHERE id = %s", (id,))

    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail=f"No se encontró el producto con ID: {id}")

    return {"message": "Producto ha eliminado correctamente"}