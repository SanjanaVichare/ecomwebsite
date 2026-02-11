from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    email = db.Column(db.String(120), unique=True)
    password = db.Column(db.String(200))


class Product(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(200))
    price = db.Column(db.Float)

    image = db.Column(db.String(300))   # image url

    colors = db.Column(db.String(200))  # "Red,Black,Blue"
    sizes = db.Column(db.String(200))   # "S,M,L,XL"

    stock = db.Column(db.Integer)

    supplier = db.Column(db.String(200))

class Cart(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(db.Integer)

    product_id = db.Column(db.Integer)

    quantity = db.Column(db.Integer)

    color = db.Column(db.String(50))

    size = db.Column(db.String(50))



class Order(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer)
    total = db.Column(db.Float)

