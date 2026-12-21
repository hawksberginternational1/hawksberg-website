import os
import logging
from html import escape

import requests
from dotenv import load_dotenv

load_dotenv()

# ---------------------------------------------------------------------------
# Brevo configuration
# ---------------------------------------------------------------------------

BREVO_API_KEY = os.getenv("BREVO_API_KEY")
QUIZ_BREVO_API_KEY = os.getenv("QUIZ_BREVO_API_KEY") or BREVO_API_KEY

FROM_EMAIL = os.getenv("FROM_EMAIL")
FROM_NAME = os.getenv("FROM_NAME", "Hawksberg International")

ADMIN_EMAIL = os.getenv("ADMIN_EMAIL")
ADMIN_EMAIL_2 = os.getenv("ADMIN_EMAIL_2")

BREVO_URL = "https://api.brevo.com/v3/smtp/email"


# ---------------------------------------------------------------------------
# ISO 9001:2026 free training registration email
# ---------------------------------------------------------------------------

def send_iso_9001_2026_registration_email(
    full_name,
    email,
    mobile_number,
    company_name,
    created_at,
):
    if not BREVO_API_KEY:
        logging.error("Brevo API key is not configured")
        return False

    if not FROM_EMAIL:
        logging.error("FROM_EMAIL is not configured")
        return False

    body = f"""
    <div style="font-family:Arial,sans-serif;color:#22152c;max-width:680px;">
      <h2 style="color:#25052f;">New ISO 9001:2026 Free Training Registration</h2>
      <table cellpadding="10" cellspacing="0" width="100%"
        style="border-collapse:collapse;border:1px solid #d8cfe1;">
        <tr style="background:#f8f7fb;">
          <td style="border-bottom:1px solid #d8cfe1;"><b>Full Name</b></td>
          <td style="border-bottom:1px solid #d8cfe1;">{escape(str(full_name))}</td>
        </tr>
        <tr>
          <td style="border-bottom:1px solid #d8cfe1;"><b>Email Address</b></td>
          <td style="border-bottom:1px solid #d8cfe1;">{escape(str(email))}</td>
        </tr>
        <tr style="background:#f8f7fb;">
          <td style="border-bottom:1px solid #d8cfe1;"><b>Mobile Number</b></td>
          <td style="border-bottom:1px solid #d8cfe1;">{escape(str(mobile_number))}</td>
        </tr>
        <tr>
          <td style="border-bottom:1px solid #d8cfe1;"><b>Company Name</b></td>
          <td style="border-bottom:1px solid #d8cfe1;">{escape(str(company_name))}</td>
        </tr>
        <tr style="background:#f8f7fb;">
          <td><b>Registration Date and Time</b></td>
          <td>{escape(str(created_at))}</td>
        </tr>
      </table>
    </div>
    """

    payload = {
        "sender": {
            "name": FROM_NAME,
            "email": FROM_EMAIL,
        },
        # "to": [{"email": "jagayathri722@gmail.com"}],
        "to": [{"email": "hawksberginternational@gmail.com"}],
        "subject": "New ISO 9001:2026 Free Training Registration",
        "htmlContent": body,
    }
    headers = {
        "accept": "application/json",
        "api-key": BREVO_API_KEY,
        "content-type": "application/json",
    }

    try:
        response = requests.post(
            BREVO_URL,
            headers=headers,
            json=payload,
            timeout=30,
        )
        logging.info(
            "BREVO ISO 9001:2026 registration status: %s",
            response.status_code,
        )
        response.raise_for_status()
        return True
    except requests.RequestException:
        logging.exception("Unable to send ISO 9001:2026 registration notification email")
        return False
    except Exception:
        logging.exception("Unexpected ISO 9001:2026 registration email error")
        return False


# ---------------------------------------------------------------------------
# Enquiry email
# ---------------------------------------------------------------------------

def send_enquiry_email(name, email, phone, subject, message):
    if not BREVO_API_KEY:
        logging.error("Brevo API key is not configured")
        return False

    if not FROM_EMAIL:
        logging.error("FROM_EMAIL is not configured")
        return False

    headers = {
        "accept": "application/json",
        "api-key": BREVO_API_KEY,
        "content-type": "application/json",
    }

    body = f"""
    <h2>New Hawksberg Enquiry</h2>

    <table cellpadding="8" cellspacing="0" border="1"
    style="border-collapse:collapse;">

        <tr>
            <td><b>Name</b></td>
            <td>{escape(str(name))}</td>
        </tr>

        <tr>
            <td><b>Email</b></td>
            <td>{escape(str(email))}</td>
        </tr>

        <tr>
            <td><b>Phone</b></td>
            <td>{escape(str(phone))}</td>
        </tr>

        <tr>
            <td><b>Subject</b></td>
            <td>{escape(str(subject))}</td>
        </tr>

        <tr>
            <td><b>Message</b></td>
            <td>{escape(str(message))}</td>
        </tr>

    </table>
    """

    recipients = [
        email.strip()
        for email in (ADMIN_EMAIL, ADMIN_EMAIL_2)
        if email and email.strip()
    ]

    # Preserve the existing fallback recipients if admin variables
    # are not configured.
    if not recipients:
        recipients = [
            "jagayathri722@gmail.com",
            "hawksberginternational@gmail.com",
        ]

    payload = {
        "sender": {
            "name": FROM_NAME,
            "email": FROM_EMAIL,
        },
        "to": [
            {"email": recipient}
            for recipient in recipients
        ],
        "subject": "New Hawksberg Enquiry",
        "htmlContent": body,
    }

    try:
        response = requests.post(
            BREVO_URL,
            headers=headers,
            json=payload,
            timeout=30,
        )

        logging.info("BREVO enquiry status: %s", response.status_code)
        logging.info("BREVO enquiry response: %s", response.text)

        response.raise_for_status()
        return True

    except requests.RequestException:
        logging.exception("Unable to send Hawksberg enquiry email")
        return False

    except Exception:
        logging.exception("Unexpected error while sending enquiry email")
        return False


# ---------------------------------------------------------------------------
# ISO 14001 quiz pass email
# ---------------------------------------------------------------------------

def send_iso14001_quiz_pass_email(
    candidate_name,
    candidate_email,
    training_code,
    score,
    total_questions,
    percentage,
):
    recipients = ["hawksberginternational@gmail.com"]

    if not QUIZ_BREVO_API_KEY:
        logging.error("ISO 14001 quiz email is not configured: Brevo API key is missing")
        return False

    if not FROM_EMAIL:
        logging.error("ISO 14001 quiz email is not configured: FROM_EMAIL is missing")
        return False

    if not recipients:
        logging.error("ISO 14001 quiz email has no recipients")
        return False

    details = {
        "Candidate Name": candidate_name,
        "Candidate Email": candidate_email,
        "Training": "ISO 14001",
        "Training Code": training_code,
        "Score": f"{score} / {total_questions}",
        "Total Questions": total_questions,
        "Percentage": f"{percentage}%",
        "Result": "PASS",
    }

    rows = "".join(
        f"<tr>"
        f"<td><b>{escape(str(label))}</b></td>"
        f"<td>{escape(str(value))}</td>"
        f"</tr>"
        for label, value in details.items()
    )

    payload = {
        "sender": {
            "name": FROM_NAME,
            "email": FROM_EMAIL,
        },
        "to": [
            {"email": email}
            for email in recipients
        ],
        "subject": "ISO 14001 Training Quiz Result",
        "htmlContent": (
            "<h2>ISO 14001 Training Quiz Result</h2>"
            "<table cellpadding='8' cellspacing='0' border='1' "
            "style='border-collapse:collapse'>"
            f"{rows}"
            "</table>"
        ),
    }

    headers = {
        "accept": "application/json",
        "api-key": QUIZ_BREVO_API_KEY,
        "content-type": "application/json",
    }

    try:
        response = requests.post(
            BREVO_URL,
            headers=headers,
            json=payload,
            timeout=30,
        )

        logging.info("ISO 14001 pass email status: %s", response.status_code)
        logging.info("ISO 14001 pass email response: %s", response.text)

        response.raise_for_status()
        return True

    except requests.RequestException:
        logging.exception("Unable to send ISO 14001 pass email")
        return False

    except Exception:
        logging.exception("Unexpected error while sending ISO 14001 pass email")
        return False


    # ---------------------------------------------------------------------------
# ISO 14001 RETEST quiz pass email
# ---------------------------------------------------------------------------

def send_iso14001_retest_pass_email(
    candidate_name,
    candidate_email,
    training_code,
    score,
    total_questions,
    percentage,
):
    recipients = ["hawksberginternational@gmail.com"]
    if not QUIZ_BREVO_API_KEY:
        logging.error(
            "ISO 14001 retest pass email is not configured: "
            "QUIZ_BREVO_API_KEY is missing"
        )
        return False
    if not FROM_EMAIL:
        logging.error(
            "ISO 14001 retest pass email is not configured: "
            "FROM_EMAIL is missing"
        )
        return False

    details = {
        "Candidate Name": candidate_name,
        "Candidate Email": candidate_email,
        "Standard": "ISO 14001",
        "User ID": training_code,
        "Score": f"{score} / {total_questions}",
        "Total Questions": total_questions,
        "Pass Percentage": f"{percentage}%",
        "Result": "PASS",
    }

    rows = "".join(
        f"<tr>"
        f"<td><b>{escape(str(label))}</b></td>"
        f"<td>{escape(str(value))}</td>"
        f"</tr>"
        for label, value in details.items()
    )

    payload = {
        "sender": {
            "name": FROM_NAME,
            "email": FROM_EMAIL,
        },
        "to": [
            {"email": email}
            for email in recipients
        ],
        "subject": "ISO 14001 Training Quiz Result",
        "htmlContent": (
            "<h2>ISO 14001 Training Quiz Result</h2>"
            "<table cellpadding='8' cellspacing='0' border='1' "
            "style='border-collapse:collapse'>"
            f"{rows}"
            "</table>"
        ),
    }

    headers = {
        "accept": "application/json",
        "api-key": QUIZ_BREVO_API_KEY,
        "content-type": "application/json",
    }

    try:
        response = requests.post(
            BREVO_URL,
            headers=headers,
            json=payload,
            timeout=30,
        )

        logging.info("ISO 14001 retest pass email status: %s", response.status_code)
        logging.info("ISO 14001 retest pass email response: %s", response.text)

        response.raise_for_status()
        return True

    except requests.RequestException:
        logging.exception("Unable to send ISO 14001 retest pass email")
        return False

    except Exception:
        logging.exception("Unexpected error while sending ISO 14001 retest pass email")
        return False


        


    """
    Send the ISO 14001 retest pass email to the admin.
    """


# ---------------------------------------------------------------------------
# ISO 14001 retest request email
# ---------------------------------------------------------------------------

def send_iso14001_retest_request_email(
    candidate_name,
    candidate_email,
    score,
    requested_at,
    accept_url,
    reject_url,
    recipient,
):
    """
    Send the ISO 14001 retest request email to the admin.

    Accept/Reject links execute the backend action immediately.
    There is intentionally no confirmation-page step in this email.
    """

    # Prefer the quiz-specific key, but fall back to the existing
    # BREVO_API_KEY so the retest email does not fail only because
    # QUIZ_BREVO_API_KEY is absent.
    api_key = QUIZ_BREVO_API_KEY or BREVO_API_KEY

    if not api_key:
        logging.error(
            "ISO 14001 retest email is not configured: "
            "BREVO_API_KEY / QUIZ_BREVO_API_KEY is missing"
        )
        return False

    if not FROM_EMAIL:
        logging.error(
            "ISO 14001 retest email is not configured: "
            "FROM_EMAIL is missing"
        )
        return False

    # email_recipient = (
    #     (recipient or "").strip()
    #     or (ADMIN_EMAIL or "").strip()
    # )

    # # Preserve a safe fallback for the current project configuration.
    # if not email_recipient:
    #     email_recipient = "jagayathri722@gmail.com"
    email_recipient = "hawksberginternational@gmail.com"

    details = {
        "Name": candidate_name,
        "Email": candidate_email,
        "Training": "ISO 14001",
        "Training Code": "iso14001",
        "Score": f"{score}/10",
        "Result": "FAIL",
        "Request Date/Time": requested_at.isoformat(),
    }

    rows = "".join(
        f"<tr>"
        f"<td><b>{escape(str(label))}</b></td>"
        f"<td>{escape(str(value))}</td>"
        f"</tr>"
        for label, value in details.items()
    )

    safe_accept_url = escape(str(accept_url), quote=True)
    safe_reject_url = escape(str(reject_url), quote=True)

    payload = {
        "sender": {
            "name": FROM_NAME,
            "email": FROM_EMAIL,
        },
        "to": [
            {
                "email": email_recipient,
            }
        ],
        "subject": "ISO 14001 Retest Request",
        "htmlContent": (
            "<h2>ISO 14001 RETEST REQUEST</h2>"

            "<h3>Candidate</h3>"

            "<table cellpadding='8' cellspacing='0' border='1' "
            "style='border-collapse:collapse'>"
            f"{rows}"
            "</table>"

            "<h3>Actions</h3>"

            f"<p>"
            f"<a href='{safe_accept_url}' "
            "style='display:inline-block;"
            "padding:12px 18px;"
            "background:#16803c;"
            "color:#fff;"
            "text-decoration:none;"
            "font-weight:bold;"
            "border-radius:6px'>"
            "Accept Retest"
            "</a>"
            "</p>"

            f"<p>"
            f"<a href='{safe_reject_url}' "
            "style='display:inline-block;"
            "padding:12px 18px;"
            "background:#b42318;"
            "color:#fff;"
            "text-decoration:none;"
            "font-weight:bold;"
            "border-radius:6px'>"
            "Reject Retest"
            "</a>"
            "</p>"

            "<p>"
            "Clicking Accept or Reject immediately updates the retest "
            "request. No additional confirmation is required."
            "</p>"
        ),
    }

    headers = {
        "accept": "application/json",
        "api-key": api_key,
        "content-type": "application/json",
    }

    try:
        logging.info(
            "Sending ISO 14001 retest request email to %s",
            email_recipient,
        )

        response = requests.post(
            BREVO_URL,
            headers=headers,
            json=payload,
            timeout=30,
        )

        logging.info(
            "ISO 14001 retest email Brevo status: %s",
            response.status_code,
        )

        logging.info(
            "ISO 14001 retest email Brevo response: %s",
            response.text,
        )

        response.raise_for_status()

        logging.info(
            "ISO 14001 retest request email sent successfully"
        )

        return True

    except requests.RequestException:
        logging.exception(
            "Brevo API request failed while sending "
            "ISO 14001 retest request email"
        )
        return False

    except Exception:
        logging.exception(
            "Unexpected error while sending "
            "ISO 14001 retest request email"
        )
        return False


def send_float_enquiry_email(email, mobile_number, request_type, created_at):
    """
    Send notification for DPDP demo or sample session enquiries.
    Uses the existing Brevo configuration.
    """

    api_key = BREVO_API_KEY

    if not api_key:
        logging.error("Brevo API key is not configured for float enquiry")
        return False

    if not FROM_EMAIL:
        logging.error("FROM_EMAIL is not configured for float enquiry")
        return False

    request_labels = {
        "request_demo": {
            "subject": "New Request Through Demo",
            "title": "New Request Through Demo",
        },
        "download_sample_session": {
            "subject": "New Download a Sample Session Request",
            "title": "New Download a Sample Session Request",
        },
    }

    request_details = request_labels.get(request_type)

    if not request_details:
        logging.error("Invalid float enquiry request type: %s", request_type)
        return False

    body = f"""
    <div style="font-family:Arial,sans-serif;color:#172033;max-width:680px;">
        <h2 style="color:#0b1f3a;">{escape(request_details["title"])}</h2>

        <table cellpadding="10" cellspacing="0" width="100%"
            style="border-collapse:collapse;border:1px solid #d8dce5;">

            <tr style="background:#f5f7fa;">
                <td><b>Request Type</b></td>
                <td>{escape(request_details["title"])}</td>
            </tr>

            <tr>
                <td><b>Email Address</b></td>
                <td>{escape(str(email))}</td>
            </tr>

            <tr style="background:#f5f7fa;">
                <td><b>Mobile Number</b></td>
                <td>{escape(str(mobile_number))}</td>
            </tr>

            <tr>
                <td><b>Request Date and Time</b></td>
                <td>{escape(str(created_at))}</td>
            </tr>

        </table>
    </div>
    """

    # recipients = [
    #     address.strip()
    #     for address in (ADMIN_EMAIL, ADMIN_EMAIL_2)
    #     if address and address.strip()
    # ]

    # if not recipients:
    #     recipients = ["jagayathri722@gmail.com"]
    recipients = [
        ADMIN_EMAIL_2.strip()
    ] if ADMIN_EMAIL_2 and ADMIN_EMAIL_2.strip() else []

    if not recipients:
        logging.error("ADMIN_EMAIL_2 is not configured for float enquiry")
        return False

    payload = {
        "sender": {
            "name": FROM_NAME,
            "email": FROM_EMAIL,
        },
        "to": [
            {"email": recipient}
            for recipient in recipients
        ],
        "subject": request_details["subject"],
        "htmlContent": body,
    }

    headers = {
        "accept": "application/json",
        "api-key": api_key,
        "content-type": "application/json",
    }

    try:
        response = requests.post(
            BREVO_URL,
            headers=headers,
            json=payload,
            timeout=30,
        )

        logging.info(
            "BREVO float enquiry email status: %s",
            response.status_code,
        )
        logging.info(
            "BREVO float enquiry response: %s",
            response.text,
        )

        response.raise_for_status()
        return True

    except requests.RequestException:
        logging.exception("Unable to send float enquiry notification email")
        return False

    except Exception:
        logging.exception("Unexpected float enquiry email error")
        return False

