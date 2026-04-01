from datetime import date
from enum import Enum
from pydantic import BaseModel


class TransactionType(str, Enum):
    income = "income"
    expense = "expense"


class TransactionBase(BaseModel):
    description: str
    amount: float
    date: date
    category: str
    type: TransactionType


class TransactionCreate(TransactionBase):
    pass


class Transaction(TransactionBase):
    id: int

    class Config:
        orm_mode = True
