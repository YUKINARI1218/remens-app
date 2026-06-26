from app.extensions import db


class Character(db.Model):
    __tablename__ = "characters"

    character_id = db.Column(db.Integer, primary_key=True)
    character_name = db.Column(db.String(100), nullable=False)
    default_image_url = db.Column(db.String(500), nullable=True)

    dialogues = db.relationship("CharacterDialogue", backref="character", lazy="select")

    def to_dict(self) -> dict:
        return {
            "character_id": self.character_id,
            "character_name": self.character_name,
            "default_image_url": self.default_image_url,
        }


class CharacterDialogue(db.Model):
    __tablename__ = "character_dialogues"

    dialogue_id = db.Column(db.Integer, primary_key=True)
    character_id = db.Column(
        db.Integer, db.ForeignKey("characters.character_id"), nullable=False
    )
    condition_rank = db.Column(db.String(20), nullable=True)
    condition_time = db.Column(db.String(20), nullable=True)
    message_text = db.Column(db.Text, nullable=False)
    expression_id = db.Column(db.Integer, nullable=True)
