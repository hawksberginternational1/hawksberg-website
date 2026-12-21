
import os
import logging
import requests

from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

BREVO_API_URL = "https://api.brevo.com/v3/smtp/email"


def send_dpdp_enquiry_email(name, phone, business_type):

    api_key = os.getenv("BREVO_API_KEY")
    from_email = os.getenv("FROM_EMAIL")
    from_name = os.getenv("FROM_NAME", "Hawksberg International")
    # admin_email = os.getenv("ADMIN_EMAIL")
    admin_email = os.getenv("ADMIN_EMAIL_2")

    if not all([api_key, from_email, admin_email]):
        logger.error("DPDP Brevo email configuration missing")
        return False

    payload = {
        "sender": {
            "name": from_name,
            "email": from_email
        },
        "to": [
            {
                "email": admin_email
            }
        ],
        "subject": "New DPDP Enquiry - Hawksberg International",
        "textContent": f"""
New DPDP Enquiry Received

Name: {name}
Phone: {phone}
Business Type: {business_type}

Source: DPDP Consulting in Chennai
"""
    }

    try:
        response = requests.post(
            BREVO_API_URL,
            headers={
                "accept": "application/json",
                "api-key": api_key,
                "content-type": "application/json"
            },
            json=payload,
            timeout=20
        )

        response.raise_for_status()

        logger.info("DPDP enquiry email sent through Brevo")
        return True

    except requests.RequestException:
        logger.exception("DPDP Brevo email failed")
        return False
