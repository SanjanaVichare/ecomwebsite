from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from werkzeug.security import generate_password_hash, check_password_hash

from models import db, User, Product, Cart, Order


def create_app():

    app = Flask(__name__)
    CORS(app)

    # ================= CONFIG =================

    app.config["JWT_SECRET_KEY"] = "change-this-later"
    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # ================= INIT =================

    db.init_app(app)
    JWTManager(app)

    with app.app_context():
        db.create_all()

    # ================= HOME =================

    @app.route("/")
    def home():
        return {"msg": "Backend running"}

    # ================= AUTH =================

    @app.route("/register", methods=["POST"])
    def register():

        data = request.json

        user = User(
            name=data["name"],
            email=data["email"],
            password=generate_password_hash(data["password"])
        )

        db.session.add(user)
        db.session.commit()

        return {"msg": "Registered"}

    @app.route("/login", methods=["POST"])
    def login():

        data = request.json

        user = User.query.filter_by(email=data["email"]).first()

        if not user:
            return {"msg": "Invalid user"}, 401

        if not check_password_hash(user.password, data["password"]):
            return {"msg": "Wrong password"}, 401

        token = create_access_token(identity=user.id)

        return {"token": token}

    # ================= PRODUCTS (USER) =================

    @app.route("/products", methods=["GET"])
    def get_products():

        products = Product.query.all()

        data = []

        for p in products:

            data.append({
                "id": p.id,
                "name": p.name,
                "price": p.price,
                "image": p.image,
                "colors": p.colors.split(","),
                "sizes": p.sizes.split(","),
            })

        return jsonify(data)

    # ================= PRODUCTS (ADMIN) =================

    @app.route("/admin/product", methods=["POST"])
    def add_product():

        data = request.json

        product = Product(
            name=data["name"],
            price=data["price"],
            image=data["image"],
            colors=",".join(data["colors"]),
            sizes=",".join(data["sizes"]),
            stock=data["stock"],
            supplier=data["supplier"]
        )

        db.session.add(product)
        db.session.commit()

        return {"msg": "Product added"}

    @app.route("/admin/products", methods=["GET"])
    def admin_products():

        products = Product.query.all()

        data = []

        for p in products:

            data.append({
                "id": p.id,
                "name": p.name,
                "price": p.price,
                "image": p.image,
                "colors": p.colors,
                "sizes": p.sizes,
                "stock": p.stock,
                "supplier": p.supplier
            })

        return jsonify(data)

    @app.route("/admin/product/<int:id>", methods=["PUT"])
    def update_product(id):

        data = request.json

        product = Product.query.get(id)

        if not product:
            return {"msg": "Not found"}, 404

        product.stock = data["stock"]

        db.session.commit()

        return {"msg": "Updated"}

    # ================= CART =================

    @app.route("/cart", methods=["POST"])
    @jwt_required()
    def add_cart():

        user_id = get_jwt_identity()
        data = request.json

        cart = Cart(
            user_id=user_id,
            product_id=data["product_id"],
            quantity=data["quantity"],
            color=data["color"],
            size=data["size"]
        )

        db.session.add(cart)
        db.session.commit()

        return {"msg": "Added to cart"}


    @app.route("/cart", methods=["GET"])
    @jwt_required()
    def get_cart():

        user_id = get_jwt_identity()

        carts = Cart.query.filter_by(user_id=user_id).all()

        result = []

        for c in carts:

            p = Product.query.get(c.product_id)

            result.append({
                "id": c.id,
                "name": p.name,
                "price": p.price,
                "qty": c.quantity
            })

        return jsonify(result)

    # ================= ORDER =================

    @app.route("/order", methods=["POST"])
    @jwt_required()
    def place_order():

        user_id = get_jwt_identity()

        carts = Cart.query.filter_by(user_id=user_id).all()

        total = 0

        for c in carts:

            p = Product.query.get(c.product_id)

            total += p.price * c.quantity
            p.stock -= c.quantity

        order = Order(
            user_id=user_id,
            total=total
        )

        db.session.add(order)

        Cart.query.filter_by(user_id=user_id).delete()

        db.session.commit()

        return {
            "msg": "Order placed",
            "total": total
        }

    # ================= ADMIN ORDERS =================

    @app.route("/admin/orders", methods=["GET"])
    def admin_orders():

        orders = Order.query.all()

        data = []

        for o in orders:

            data.append({
                "id": o.id,
                "user_id": o.user_id,
                "total": o.total
            })

        return jsonify(data)

    # ================= RETURN =================

    return app


# ================= START =================

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)
