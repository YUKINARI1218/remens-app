"""Custom Flask CLI commands."""
from __future__ import annotations

import click
from flask.cli import with_appcontext

from app.extensions import db


def register_cli(app):
    @app.cli.command("init-db")
    @with_appcontext
    def init_db():
        """Create all tables (for SQLite / quick start; use migrations in prod)."""
        db.create_all()
        click.echo("Database tables created.")

    @app.cli.command("seed")
    @with_appcontext
    def seed():
        """Insert the reward catalog, sample products, and a demo user."""
        from app.seed import seed_all

        seed_all()
        click.echo("Seed data inserted.")

    @app.cli.command("rank-judge")
    @with_appcontext
    def rank_judge():
        """Run the monthly rank-judging batch (毎月1日 0:00 JST 想定)."""
        from app.services.ranks import judge_all_users

        summary = judge_all_users()
        click.echo(
            f"Rank judge complete: processed={summary['processed']} "
            f"changed={summary['changed']} distribution={summary['distribution']}"
        )
