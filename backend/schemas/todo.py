from typing import List, Optional, Dict
from datetime import datetime
from pydantic import BaseModel
from pydantic import ConfigDict

class TodoBase(BaseModel):
    title: str
    description: Optional[str] = None

class TodoCreate(TodoBase):
    title: str
    description: Optional[str] = None

class TodoUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None


class TodoRead(TodoBase):
    id: int
    session_id: Optional[str] = None
    completed: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
