
import logging

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.core.database import get_db
from app.models.float_enquiry import FloatEnquiry
from app.schemas.float_enquiry import (
    FloatEnquiryCreate,
    FloatEnquiryResponse
)
from app.services.email_service import send_float_enquiry_email


logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/float-enquiries",
    tags=["Float Enquiries"]
)


@router.post(
    "/",
    response_model=FloatEnquiryResponse,
    status_code=status.HTTP_201_CREATED
)
def create_float_enquiry(
    enquiry: FloatEnquiryCreate,
    db: Session = Depends(get_db)
):
    # Step 1: Save enquiry in database
    try:
        new_enquiry = FloatEnquiry(
            email=enquiry.email,
            mobile_number=enquiry.mobile_number,
            request_type=enquiry.request_type
        )

        db.add(new_enquiry)
        db.commit()
        db.refresh(new_enquiry)

    except SQLAlchemyError:
        db.rollback()
        logger.exception("Failed to save float enquiry")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to save your enquiry. Please try again."
        )

    # Step 2: Send notification email after successful database save
    try:
        email_sent = send_float_enquiry_email(
            email=new_enquiry.email,
            mobile_number=new_enquiry.mobile_number,
            request_type=new_enquiry.request_type,
            created_at=new_enquiry.created_at
        )

        if not email_sent:
            logger.error(
                "Float enquiry saved, but notification email failed. "
                "Enquiry ID: %s",
                new_enquiry.id
            )

    except Exception:
        logger.exception(
            "Unexpected email notification error. Enquiry ID: %s",
            new_enquiry.id
        )

    # Step 3: Return successful database response
    return new_enquiry
