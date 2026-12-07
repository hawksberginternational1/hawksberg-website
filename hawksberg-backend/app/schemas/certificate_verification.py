from datetime import date

from pydantic import BaseModel, ConfigDict, Field


class CertificateVerificationRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    certificate_number: str = Field(min_length=1)
    certificate_date: date


class CertificateDetails(BaseModel):
    name: str
    company: str | None = None
    certificate_number: str
    certificate_date: date
    training: str
    address: str | None = None
    certificate_type: str | None = None
    compliance: str | None = None
    authorized_signatory: str | None = None


class CertificateVerificationResponse(BaseModel):
    verified: bool
    message: str
    certificate: CertificateDetails | None = None