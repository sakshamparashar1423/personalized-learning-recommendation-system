import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

CAREER_SKILLS = {
    "Data Scientist": ["Python", "Statistics", "SQL", "Data Analysis", "Machine Learning", "Data Visualization"],
    "Full Stack Developer": ["HTML", "CSS", "JavaScript", "React", "APIs", "Node.js", "Databases"],
    "AI Engineer": ["Python", "Linear Algebra", "Machine Learning", "Deep Learning", "NLP"],
    "Cybersecurity Analyst": ["Networking", "Linux", "Security Fundamentals", "Python", "Risk Analysis"],
    "UI/UX Designer": ["User Research", "Wireframing", "Figma", "Prototyping", "Accessibility"],
    "Business Analyst": ["Excel", "SQL", "Statistics", "Communication", "Data Visualization"],
}

def _csv(value):
    return [x.strip() for x in (value or "").split(",") if x.strip()]

def recommend(student, courses, enrolled_ids=None, limit=6):
    enrolled_ids = enrolled_ids or set()
    if not courses:
        return []
    interests = _csv(student.interests)
    career_skills = CAREER_SKILLS.get(student.career_goal, [])
    student_text = " ".join(interests + career_skills + [student.career_goal, student.level, student.learning_style])
    course_texts = [
        " ".join([c.title, c.description, c.category, c.difficulty, c.skills or "", c.format])
        for c in courses
    ]
    corpus = [student_text] + course_texts
    try:
        matrix = TfidfVectorizer(stop_words="english").fit_transform(corpus)
        similarities = cosine_similarity(matrix[0:1], matrix[1:]).flatten()
    except ValueError:
        similarities = np.zeros(len(courses))

    results = []
    for idx, course in enumerate(courses):
        if course.id in enrolled_ids:
            continue
        course_skills = _csv(course.skills)
        interest_match = min(1.0, sum(any(i.lower() in s.lower() or s.lower() in i.lower() for s in course_skills + [course.category]) for i in interests) / max(1, len(interests)))
        career_match = min(1.0, sum(any(req.lower() in skill.lower() or skill.lower() in req.lower() for skill in course_skills) for req in career_skills) / max(1, len(career_skills)))
        level_order = {"beginner": 1, "intermediate": 2, "advanced": 3}
        gap = abs(level_order.get((student.level or "beginner").lower(), 1) - level_order.get((course.difficulty or "beginner").lower(), 1))
        level_match = 1.0 if gap == 0 else (0.7 if gap == 1 else 0.35)
        preference_match = 1.0 if (student.learning_style or "").lower() in (course.format or "").lower() or student.learning_style == "Mixed" else 0.65
        quality = max(0, min(1, (course.rating or 0) / 5))
        content = float(similarities[idx])
        # Collaborative signal is intentionally neutral until enough real interactions exist.
        collaborative = 0.0
        score = (0.30 * max(content, interest_match) +
                 0.20 * career_match +
                 0.15 * level_match +
                 0.10 * preference_match +
                 0.05 * quality +
                 0.20 * collaborative)
        reasons = []
        if interests: reasons.append(f"matches your interests in {interests[0]}")
        if career_match >= 0.25: reasons.append(f"supports your {student.career_goal} career goal")
        if level_match >= 0.7: reasons.append(f"fits your {student.level.lower()} level")
        if not reasons: reasons.append("is a useful next step in your learning catalogue")
        results.append({
            "course": course,
            "score": round(score * 100, 1),
            "reason": "Recommended because it " + ", and ".join(reasons) + ".",
            "signals": {"content_similarity": round(content, 3), "career_match": round(career_match, 3),
                        "interest_match": round(interest_match, 3), "level_match": round(level_match, 3)}
        })
    return sorted(results, key=lambda x: x["score"], reverse=True)[:limit]

def skill_gap(student):
    required = CAREER_SKILLS.get(student.career_goal, [])
    known = {s.lower() for s in _csv(student.interests)}
    return [{"skill": s, "status": "develop" if s.lower() not in known else "in profile",
             "priority": "High" if s.lower() not in known else "Maintain"} for s in required]

def learning_path(goal, level="Beginner"):
    paths = {
        "Data Scientist": [
            ("Foundations", ["Python basics", "Statistics", "SQL"]),
            ("Data analysis", ["Pandas and NumPy", "Data cleaning", "Data visualization"]),
            ("Machine learning", ["Supervised learning", "Model evaluation", "Feature engineering"]),
            ("Portfolio", ["Exploratory data analysis project", "Prediction project"])
        ],
        "Full Stack Developer": [
            ("Web foundations", ["HTML", "CSS", "JavaScript"]),
            ("Frontend", ["React", "Responsive design", "API integration"]),
            ("Backend", ["Python or Node.js", "REST APIs", "Authentication"]),
            ("Database and projects", ["SQL", "Database design", "Full-stack capstone"])
        ],
        "AI Engineer": [
            ("Foundations", ["Python", "Linear algebra", "Probability"]),
            ("Machine learning", ["Scikit-learn", "Model evaluation", "Feature engineering"]),
            ("Deep learning", ["Neural networks", "PyTorch fundamentals", "NLP"]),
            ("Projects", ["Build and evaluate an AI application"])
        ]
    }
    chosen = paths.get(goal, paths["Data Scientist"])
    return [{"phase": name, "items": items, "completed": 0} for name, items in chosen]
