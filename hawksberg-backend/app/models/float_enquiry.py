
from sqlalchemy import Column, BigInteger, String, DateTime, func

from app.core.database import Base


class FloatEnquiry(Base):
    __tablename__ = "float_enquiries"

    id = Column(BigInteger, primary_key=True, index=True, autoincrement=True)
    email = Column(String, nullable=False, index=True)
    mobile_number = Column(String(10), nullable=False)
    request_type = Column(String(100), nullable=False)
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
