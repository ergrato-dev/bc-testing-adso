"""Repositorio con SQLAlchemy sobre PostgreSQL.

Contrato: find_all, find_by_id, create, delete. En los tests unitarios y de API
se reemplaza por el repositorio falso de tests/fakes.py, que cumple el mismo contrato.
"""

import os
from functools import cache

from sqlalchemy import String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column

DEFAULT_URL = "postgresql+psycopg://reto:reto@localhost:__PORT_DB__/__ENTS__"


class Base(DeclarativeBase):
    pass


class __ENT_P__(Base):
    __tablename__ = "__ENTS__"

    id: Mapped[int] = mapped_column(primary_key=True)
    __C1__: Mapped[str] = mapped_column(String(255))
    __C2__: Mapped[str] = mapped_column(String(255))
    __C3__: Mapped[int]

    def to_dict(self) -> dict:
        return {"id": self.id, "__C1__": self.__C1__, "__C2__": self.__C2__, "__C3__": self.__C3__}


@cache
def get_engine():
    engine = create_engine(os.environ.get("DATABASE_URL", DEFAULT_URL))
    Base.metadata.create_all(engine)
    return engine


class SqlRepository:
    def __init__(self, session: Session):
        self.session = session

    def find_all(self) -> list[dict]:
        return [x.to_dict() for x in self.session.scalars(select(__ENT_P__).order_by(__ENT_P__.id))]

    def find_by_id(self, item_id: int) -> dict | None:
        item = self.session.get(__ENT_P__, item_id)
        return item.to_dict() if item else None

    def create(self, data: dict) -> dict:
        item = __ENT_P__(**data)
        self.session.add(item)
        self.session.commit()
        return item.to_dict()

    def delete(self, item_id: int) -> bool:
        item = self.session.get(__ENT_P__, item_id)
        if item is None:
            return False
        self.session.delete(item)
        self.session.commit()
        return True
