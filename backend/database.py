from config import HOST, USER, PASSWORD, DATABASE, PORT
import mysql.connector
from mysql.connector import (
    Error,
    InterfaceError,
    DatabaseError,
    ProgrammingError,
    IntegrityError,
    OperationalError
)
from fastapi import HTTPException

def get_db():
    try:
        connection = mysql.connector.connect(
            host=HOST,
            user=USER,
            password=PASSWORD,
            database=DATABASE,
            port=PORT
        )
    except InterfaceError:
        # Servidor no responde o está apagado
        raise HTTPException(status_code=503, detail="Base de datos no disponible")
    except ProgrammingError as e:
        # Usuario, contraseña o base de datos incorrecta
        raise HTTPException(status_code=401, detail=f"Error de autenticación: {e}")
    except DatabaseError as e:
        # Problema general de base de datos
        raise HTTPException(status_code=500, detail=f"Error de base de datos: {e}")
    except Error as e:
        # Cualquier otro error de MySQL
        raise HTTPException(status_code=500, detail=f"Error inesperado de MySQL: {e}")

    try:
        # Devolver conexión como generador para FastAPI
        yield connection
        connection.commit()
    except IntegrityError as e:
        raise HTTPException(status_code=409, detail=f"Conflicto de datos: {e}")
    except ProgrammingError as e:
        raise HTTPException(status_code=400, detail=f"Error en la consulta SQL: {e}")
    except OperationalError as e:
        raise HTTPException(status_code=500, detail=f"Error operacional: {e}")
    except Error as e:
        raise HTTPException(status_code=500, detail=f"Error inesperado: {e}")
    finally:
        connection.close()
