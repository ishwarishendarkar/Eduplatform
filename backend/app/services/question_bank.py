from pypdf import PdfReader
import re


def extract_questions(pdf_path):

    reader = PdfReader(pdf_path)

    text = ""

    for page in reader.pages:

        page_text = page.extract_text()

        if page_text:

            text += page_text + "\n"

    questions = []

    patterns = re.split(
        r"\n\s*\d+[\.\)]\s*",
        text
    )

    for item in patterns:

        item = item.strip()

        if len(item) > 10:

            questions.append(item)

    return questions