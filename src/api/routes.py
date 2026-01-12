from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required

api = Blueprint('api', __name__)

CORS(api)


@api.route('/signup', methods=['POST'])
def handle_signup():
    body = request.get_json()

    if "email" not in body or "password" not in body:
        return jsonify({"msg": "Falta email o password"}), 400

    user = User.query.filter_by(email=body["email"]).first()
    if user:
        return jsonify({"msg": "El usuario ya existe"}), 400

    new_user = User(email=body["email"],
                    password=body["password"], is_active=True)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "Usuario creado con éxito"}), 200


@api.route('/login', methods=['POST'])
def handle_login():

    body = request.get_json()

    user = User.query.filter_by(email=body["email"]).first()

    if user is None or user.password != body["password"]:
        return jsonify({"msg": "Bad email or password"}), 401
    access_token = create_access_token(identity=user.email)

    return jsonify({"token": access_token, "user_id": user.id}), 200


@api.route('/private', methods=['GET'])
@jwt_required()
def handle_private():
    current_user_email = get_jwt_identity()

    return jsonify({"msg": f"Bienvenido a la zona privada, usuario {current_user_email}"}), 200
