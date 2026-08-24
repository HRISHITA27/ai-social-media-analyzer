from pathlib import Path


ALLOWED_EXTENSIONS = {
    ".pdf",
    ".png",
    ".jpg",
    ".jpeg",
}

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB


def validate_file(filename: str, file_size: int) -> None:
    """Validate uploaded file type and size."""

    extension = Path(filename).suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise ValueError(
            "Unsupported file type. Please upload a PDF, PNG, JPG, or JPEG."
        )

    if file_size > MAX_FILE_SIZE:
        raise ValueError("File size must be less than 10 MB.")