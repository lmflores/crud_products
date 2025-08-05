from fastapi import FastAPI, HTTPException, status
from models import Products
from database import connection

app = FastAPI()

# ---------------- GET -------------------- #

@app.get("/products")
def get_products():
    try:
        cursor = connection.cursor()
        cursor.execute("SELECT id, product_name, brand, description, height, length, width, weight FROM products LIMIT 10;")
        products = cursor.fetchall()
        return{
            "message": "Los datos fueron obtenidos satisfactoriamente", 
            "products": products
            }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        connection.close()

# --------------- POST -------------------- #

@app.post("/products", status_code=status.HTTP_201_CREATED)
def add_product(product: Products):
    try:
        cursor = connection.cursor()
        query = ("INSERT INTO products (product_name, brand, category, description, url_image, height, length, width, weight) "
                "VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)")
        data = (
            product.product_name,
            product.brand,
            product.category,
            product.description,
            product.url_image,
            product.height,
            product.length,
            product.width,
            product.weight
        )
        cursor.execute(query, data)
        connection.commit()
        return {
            "message": f"El producto {product.product_name} ha sido creado correctamente"
        }
    except Exception as e:
        connection.rollback()
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        connection.close()