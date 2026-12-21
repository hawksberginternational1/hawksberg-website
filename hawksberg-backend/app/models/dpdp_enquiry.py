from sqlalchemy import Column, BigInteger, String, DateTime, func, Identity
from app.core.database import Base


class DPDPEnquiry(Base):
    __tablename__ = "dpdp_enquirydetails"

    id = Column(
        BigInteger,
        Identity(),
        primary_key=True,
        index=True
    )

    name = Column(String(150), nullable=False)
    phone = Column(String(20), nullable=False)

    business_type = Column(
        String(100),
        nullable=False,
        default="DPDP"
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )