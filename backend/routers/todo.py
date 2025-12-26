import uuid
from typing import Optional, List

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Cookie,
    Response,
    status,
)
from sqlalchemy.orm import Session

from db.database import get_db
from models.todo import Todo
from schemas.todo import TodoCreate, TodoUpdate, TodoRead

router = APIRouter(
    prefix="/todos",
    tags=["todos"],
)


def get_session_id(session_id: Optional[str] = Cookie(None)) -> str:
    """
    Devuelve el session_id desde la cookie o genera uno nuevo.
    """
    if not session_id:
        session_id = str(uuid.uuid4())
    return session_id


@router.post(
    "",
    response_model=TodoRead,
    status_code=status.HTTP_201_CREATED,
)
def create_todo(
    todo_in: TodoCreate,
    response: Response,
    db: Session = Depends(get_db),
    session_id: str = Depends(get_session_id),
):
    # Si la cookie no existía, setearla en la respuesta
    if "session_id" not in response.raw_headers:
        response.set_cookie(key="session_id", value=session_id, httponly=True)

    db_todo = Todo(
        title=todo_in.title,
        description=todo_in.description,
        completed=False,
        session_id=session_id,
    )
    db.add(db_todo)
    db.commit()
    db.refresh(db_todo)
    return db_todo


@router.get(
    "",
    response_model=List[TodoRead],
)
def list_todos(
    db: Session = Depends(get_db),
    session_id: str = Depends(get_session_id),
):
    # Filtrar por session_id para aislar las tareas de cada sesión
    todos = db.query(Todo).filter(Todo.session_id == session_id).all()
    return todos


@router.get(
    "/{todo_id}",
    response_model=TodoRead,
)
def get_todo(
    todo_id: int,
    db: Session = Depends(get_db),
    session_id: str = Depends(get_session_id),
):
    todo = (
        db.query(Todo)
        .filter(Todo.id == todo_id, Todo.session_id == session_id)
        .first()
    )
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    return todo


@router.put(
    "/{todo_id}",
    response_model=TodoRead,
)
def update_todo(
    todo_id: int,
    todo_in: TodoUpdate,
    db: Session = Depends(get_db),
    session_id: str = Depends(get_session_id),
):
    todo = (
        db.query(Todo)
        .filter(Todo.id == todo_id, Todo.session_id == session_id)
        .first()
    )
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    if todo_in.title is not None:
        todo.title = todo_in.title
    if todo_in.description is not None:
        todo.description = todo_in.description
    if todo_in.completed is not None:
        todo.completed = todo_in.completed

    db.commit()
    db.refresh(todo)
    return todo


@router.delete(
    "/{todo_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_todo(
    todo_id: int,
    db: Session = Depends(get_db),
    session_id: str = Depends(get_session_id),
):
    todo = (
        db.query(Todo)
        .filter(Todo.id == todo_id, Todo.session_id == session_id)
        .first()
    )
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    db.delete(todo)
    db.commit()
    return None