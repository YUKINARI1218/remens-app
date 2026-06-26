from app.extensions import db


class Product(db.Model):
    __tablename__ = "products"

    product_id = db.Column(db.Integer, primary_key=True)
    product_name = db.Column(db.String(255), nullable=False)
    # QRコード内に埋め込む検証用の識別文字列 (判定用QRハッシュ)
    qr_code_hash = db.Column(db.String(255), unique=True, nullable=False)
    scan_points = db.Column(db.Integer, nullable=False, default=50)
    deleted_at = db.Column(db.DateTime, nullable=True)

    contents = db.relationship("LearningContent", backref="product", lazy="select")

    def to_dict(self) -> dict:
        return {
            "product_id": self.product_id,
            "product_name": self.product_name,
            "scan_points": self.scan_points,
        }


class LearningContent(db.Model):
    __tablename__ = "learning_contents"

    content_id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(
        db.Integer, db.ForeignKey("products.product_id"), nullable=True
    )
    title = db.Column(db.String(255), nullable=False)
    video_url = db.Column(db.String(500), nullable=False)
    view_points = db.Column(db.Integer, nullable=False, default=10)
    deleted_at = db.Column(db.DateTime, nullable=True)

    def to_dict(self) -> dict:
        return {
            "content_id": self.content_id,
            "product_id": self.product_id,
            "title": self.title,
            "video_url": self.video_url,
            "view_points": self.view_points,
        }
