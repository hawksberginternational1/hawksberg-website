import logging

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.dpdp_enquiry import DPDPEnquiry
from app.schemas.dpdp_enquiry import DPDPEnquiryCreate
from app.services.dpdp_email_service import send_dpdp_enquiry_email


router = APIRouter(
    prefix="/api/dpdp-enquiries",
    tags=["DPDP Enquiries"]
)


@router.post("/")
def create_dpdp_enquiry(
    payload: DPDPEnquiryCreate,
    db: Session = Depends(get_db)
):

    try:
        enquiry = DPDPEnquiry(
            name=payload.name.strip(),
            phone=payload.phone.strip(),
            business_type=payload.business_type.strip()
        )

        db.add(enquiry)
        db.commit()
        db.refresh(enquiry)

    except Exception:
        db.rollback()
        logging.exception("Failed to save DPDP enquiry")

        raise HTTPException(
            status_code=500,
            detail="Unable to save DPDP enquiry"
        )

    email_sent = send_dpdp_enquiry_email(
        payload.name,
        payload.phone,
        payload.business_type
    )

    if not email_sent:
        logging.warning(
            "DPDP enquiry saved, but email notification failed"
        )

    return {
        "success": True,
        "message": "DPDP enquiry submitted successfully",
        "id": enquiry.id,
        "email_sent": email_sent
    }