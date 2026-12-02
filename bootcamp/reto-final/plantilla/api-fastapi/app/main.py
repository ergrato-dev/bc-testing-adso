from collections.abc import Iterator
from typing import Annotated

from fastapi import Depends, FastAPI, Request, Response
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.notifier import LogNotifier
from app.repository import SqlRepository, get_engine
from app.service import __ENTS_P__Service, NotFoundError, ValidationError

app = FastAPI(title="API de __ENTS__")


class __ENT_P__In(BaseModel):
    __C1__: str
    __C2__: str
    __C3__: int


def get_repository() -> Iterator[SqlRepository]:
    # En los tests se reemplaza con app.dependency_overrides[get_repository]
    with Session(get_engine()) as session:
        yield SqlRepository(session)


def get_notifier() -> LogNotifier:
    # En los tests se reemplaza con app.dependency_overrides[get_notifier]
    return LogNotifier()


def get_service(
    repository: Annotated[object, Depends(get_repository)],
    notifier: Annotated[object, Depends(get_notifier)],
) -> __ENTS_P__Service:
    return __ENTS_P__Service(repository, notifier)


Service = Annotated[__ENTS_P__Service, Depends(get_service)]


# Traduce los errores del servicio a códigos HTTP
@app.exception_handler(ValidationError)
def handle_validation_error(request: Request, exc: ValidationError):
    return JSONResponse(status_code=422, content={"detail": str(exc)})


@app.exception_handler(NotFoundError)
def handle_not_found(request: Request, exc: NotFoundError):
    return JSONResponse(status_code=404, content={"detail": str(exc)})


@app.get("/api/__ENTS__")
def list___ENTS__(service: Service):
    return service.list()


@app.get("/api/__ENTS__/{item_id}")
def get___ENT__(item_id: int, service: Service):
    return service.get(item_id)


@app.post("/api/__ENTS__", status_code=201)
def create___ENT__(body: __ENT_P__In, service: Service):
    return service.create(body.model_dump())


@app.delete("/api/__ENTS__/{item_id}", status_code=204)
def delete___ENT__(item_id: int, service: Service):
    service.remove(item_id)
    return Response(status_code=204)
