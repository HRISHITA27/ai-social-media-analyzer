from PIL import Image, ImageEnhance, ImageFilter
import pytesseract


def preprocess_image(image: Image.Image) -> Image.Image:
    """Prepare an image to improve OCR accuracy."""

    image = image.convert("L")
    image = ImageEnhance.Contrast(image).enhance(1.5)
    image = image.filter(ImageFilter.SHARPEN)

    return image


def extract_image_text(file_path: str) -> str:
    """Extract text from an image using Tesseract OCR."""

    image = Image.open(file_path)

    try:
        processed_image = preprocess_image(image)

        text = pytesseract.image_to_string(
            processed_image,
            config="--psm 6",
        )

        return text.strip()

    finally:
        image.close()