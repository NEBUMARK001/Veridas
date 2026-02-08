# MOCK DEPENDENCIES FOR DEV
from typing import Generator
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from app import models
from uuid import uuid4

reusable_oauth2 = OAuth2PasswordBearer(
    tokenUrl="/api/v1/login/access-token"
)

def get_db() -> Generator:
    # Return None or a fake session if needed, but we mock endpoints so mostly unused
    yield None

def get_current_user(token: str = "mock-token-for-dev") -> models.User:
    # Always return a mock user regardless of token
    return models.User(
        id=uuid4(),
        email="demo@veridas.com",
        tenant_id=uuid4(),
        is_active=True
    )

def get_current_active_user(
    current_user: models.User = Depends(get_current_user),
) -> models.User:
    return current_user
