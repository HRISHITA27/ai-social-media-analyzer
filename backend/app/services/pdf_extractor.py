import pymupdf


def extract_pdf_text(file_path: str) -> str:
    """Extract text from a PDF while preserving page separation."""

    document = pymupdf.open(file_path)

    try:
        pages = []

        for page in document:
            text = page.get_text("text").strip()

            if text:
                pages.append(text)

        return "\n\n".join(pages)

    finally:
        document.close()