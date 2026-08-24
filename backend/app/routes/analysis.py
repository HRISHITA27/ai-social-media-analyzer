import os
import tempfile
from pathlib import Path

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.services.content_analyzer import analyze_content
from app.services.ocr_service import extract_image_text
from app.services.pdf_extractor import extract_pdf_text
from app.utils.file_validation import validate_file


router = APIRouter(
    prefix="/api",
    tags=["analysis"],
)


@router.post("/analyze")
async def analyze_file(file: UploadFile = File(...)):
    """Upload a PDF or image and analyze its content."""

    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="No filename provided.",
        )

    contents = await file.read()
    file_size = len(contents)

    try:
        validate_file(file.filename, file_size)
    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        ) from exc

    suffix = Path(file.filename).suffix.lower()
    temporary_path = None

    try:
        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=suffix,
        ) as temporary_file:
            temporary_file.write(contents)
            temporary_path = temporary_file.name

        if suffix == ".pdf":
            text = extract_pdf_text(temporary_path)
            extraction_method = "pdf"
        else:
            text = extract_image_text(temporary_path)
            extraction_method = "ocr"

        if not text.strip():
            raise HTTPException(
                status_code=422,
                detail="No readable text was found in the uploaded file.",
            )

        analysis = analyze_content(text)

        return {
            "filename": file.filename,
            "file_type": file.content_type,
            "extraction_method": extraction_method,
            "text": text,
            "analysis": analysis,
        }

    except HTTPException:
        raise

    except Exception as exc:
        print(f"Analysis error: {exc}")

        raise HTTPException(
            status_code=500,
            detail="Failed to process the uploaded file.",
        ) from exc

    finally:
        if temporary_path and os.path.exists(temporary_path):
            os.remove(temporary_path)