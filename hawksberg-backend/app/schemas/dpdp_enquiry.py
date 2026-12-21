from pydantic import BaseModel, Field, ConfigDict


class DPDPEnquiryCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=150)
    phone: str = Field(..., min_length=7, max_length=20)
    business_type: str = Field(default="DPDP", max_length=100)


class DPDPEnquiryResponse(BaseModel):
    id: int
    name: str
    phone: str
    business_type: str
    created_at: object

    model_config = ConfigDict(from_attributes=True)