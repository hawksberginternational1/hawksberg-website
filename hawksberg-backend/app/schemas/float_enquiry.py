
from pydantic import BaseModel, Field, field_validator
from typing import Literal
import re


class FloatEnquiryCreate(BaseModel):
    email: str = Field(..., min_length=5, max_length=255)
    mobile_number: str = Field(..., min_length=10, max_length=10)
    request_type: Literal[
        "request_demo",
        "download_sample_session"
    ]

    @field_validator("email")
    @classmethod
    def validate_email(cls, value):
        value = value.strip()

        if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", value):
            raise ValueError("Enter a valid email address")

        return value

    @field_validator("mobile_number")
    @classmethod
    def validate_mobile(cls, value):
        if not re.fullmatch(r"[0-9]{10}", value):
            raise ValueError("Enter a valid 10-digit mobile number")

        return value


class FloatEnquiryResponse(BaseModel):
    id: int
    email: str
    mobile_number: str
    request_type: str

    class Config:
        from_attributes = True
