from config import HOST, USER, PASSWORD, DATABASE
import mysql.connector

connection = mysql.connector.connect(
    host=HOST,
    user=USER,
    password=PASSWORD,
    database=DATABASE
)