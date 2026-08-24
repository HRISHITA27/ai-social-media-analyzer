import re


def analyze_content(text: str) -> dict:
    """Analyze extracted text for social-media engagement potential."""

    cleaned_text = text.strip()
    words = cleaned_text.split()
    word_count = len(words)

    score = 0
    strengths = []
    improvements = []

    # Length
    if 30 <= word_count <= 250:
        score += 20
        strengths.append("The content has a suitable length for social media.")
    elif word_count < 30:
        score += 10
        improvements.append(
            "Consider adding more useful context or value."
        )
    else:
        score += 10
        improvements.append(
            "Consider making the post more concise."
        )

    # Questions
    has_question = "?" in cleaned_text

    if has_question:
        score += 15
        strengths.append(
            "The post uses a question to encourage interaction."
        )
    else:
        improvements.append(
            "Consider ending with a question to encourage comments."
        )

    # Call to action
    cta_patterns = [
        r"\bcomment\b",
        r"\bshare\b",
        r"\bfollow\b",
        r"\blearn more\b",
        r"\btry\b",
        r"\bsubscribe\b",
        r"\bjoin\b",
        r"\btell us\b",
    ]

    has_cta = any(
        re.search(pattern, cleaned_text, re.IGNORECASE)
        for pattern in cta_patterns
    )

    if has_cta:
        score += 20
        strengths.append("The post includes a call to action.")
    else:
        improvements.append(
            "Add a clear call to action such as asking readers "
            "to comment, share, or learn more."
        )

    # Hashtags
    hashtags = re.findall(r"#\w+", cleaned_text)

    if hashtags:
        score += 15
        strengths.append(
            f"The post uses {len(hashtags)} hashtag(s)."
        )
    else:
        improvements.append(
            "Consider adding 2–4 relevant hashtags."
        )

    # Strong opening
    first_sentence = re.split(r"[.!?\n]", cleaned_text)[0].strip()

    hook_words = [
        "how",
        "why",
        "discover",
        "learn",
        "stop",
        "start",
        "the secret",
        "here's",
        "did you know",
        "want to",
    ]

    has_hook = any(
        first_sentence.lower().startswith(word)
        for word in hook_words
    )

    if has_hook:
        score += 20
        strengths.append("The opening provides an engaging hook.")
    else:
        improvements.append(
            "Strengthen the opening with a clearer hook or benefit."
        )

    # Cap score
    score = min(score, 100)

    suggested_content = generate_suggestion(
        cleaned_text,
        improvements,
    )

    return {
        "score": score,
        "word_count": word_count,
        "hashtags": hashtags,
        "strengths": strengths,
        "improvements": improvements,
        "suggested_content": suggested_content,
    }


def generate_suggestion(
    text: str,
    improvements: list[str],
) -> str:
    """Generate a simple improved version of the content."""

    if not text:
        return ""

    sentences = re.split(r"(?<=[.!?])\s+", text)

    opening = sentences[0].strip()

    suggestion = (
        f"💡 {opening}\n\n"
        f"Want to learn more? Share your thoughts in the comments!\n\n"
        f"#SocialMedia #ContentMarketing #Engagement"
    )

    return suggestion