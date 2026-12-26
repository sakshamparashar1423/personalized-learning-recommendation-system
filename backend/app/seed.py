from sqlalchemy.orm import Session
from .models import Student, Course

COURSES = [
("Python for Everybody", "Learn programming fundamentals, variables, functions, and practical Python problem solving.", "Programming", "Beginner", 8, 4.8, "Python,Programming", "Video"),
("SQL and Database Fundamentals", "Query relational databases, design tables, and understand joins and aggregation.", "Data Science", "Beginner", 6, 4.7, "SQL,Databases,Data Analysis", "Reading"),
("Statistics for Data Science", "Build probability, descriptive statistics, and hypothesis testing foundations.", "Data Science", "Intermediate", 10, 4.6, "Statistics,Mathematics,Data Science", "Mixed"),
("Data Analysis with Pandas", "Clean, transform, explore, and analyze datasets using Python and Pandas.", "Data Science", "Intermediate", 9, 4.9, "Python,Pandas,Data Analysis", "Project"),
("Machine Learning Foundations", "Understand supervised learning, model training, validation, and evaluation.", "Artificial Intelligence", "Intermediate", 12, 4.9, "Python,Machine Learning,Statistics", "Video"),
("Data Visualization with Python", "Communicate insights using charts, dashboards, and visual storytelling.", "Data Science", "Beginner", 5, 4.5, "Python,Data Visualization", "Project"),
("HTML and CSS Essentials", "Create accessible, responsive web pages with semantic HTML and modern CSS.", "Web Development", "Beginner", 7, 4.7, "HTML,CSS,Web Development", "Video"),
("React from Fundamentals to Projects", "Build component-based interfaces, manage state, and consume APIs with React.", "Web Development", "Intermediate", 11, 4.8, "React,JavaScript,APIs", "Project"),
("Cybersecurity Fundamentals", "Explore networking, common threats, security controls, and safe practices.", "Cybersecurity", "Beginner", 6, 4.6, "Networking,Security Fundamentals", "Reading"),
("Deep Learning and Neural Networks", "Study neural networks, training concepts, and practical deep learning workflows.", "Artificial Intelligence", "Advanced", 14, 4.7, "Python,Deep Learning,Machine Learning", "Video"),
("Figma UI/UX Design", "Learn user research, wireframes, prototypes, and interface design fundamentals.", "Design", "Beginner", 8, 4.8, "Figma,User Research,Prototyping", "Project"),
("Business Analytics with Excel", "Use spreadsheets, formulas, pivots, and charts to answer business questions.", "Business", "Beginner", 5, 4.4, "Excel,Data Analysis,Data Visualization", "Mixed"),
("Java Programming", "Learn Java from basics to advanced object-oriented programming and application development.", "Programming", "Beginner", 12, 4.8, "Java,OOP,Programming", "Mixed"),

("C Programming", "Learn C programming, pointers, memory management, data structures and algorithms.", "Programming", "Beginner", 10, 4.7, "C,Programming,Data Structures", "Mixed"),

("C++ Programming", "Master C++ fundamentals, object-oriented programming, STL and advanced concepts.", "Programming", "Beginner", 12, 4.8, "C++,OOP,STL,Programming", "Mixed")
]

def seed(db: Session):
    if db.query(Student).count() == 0:
        db.add(Student(
            name="Maya Sharma",
            email="maya.demo@plrs.local",
            education="B.Tech Computer Science",
            level="Intermediate",
            career_goal="Data Scientist",
            interests="Python,Data Science,Artificial Intelligence,SQL",
            learning_style="Mixed",
            daily_minutes=60
        ))
        db.flush()

    # Local-only compatibility login for the original seeded learner
    legacy = db.query(Student).filter(
        Student.email == "maya.demo@plrs.local"
    ).first()

    if legacy and not legacy.password_hash:
        legacy.password_hash = "4DLQ4E8fMT9zzcQ4AAgk80kHk/+V/E7HriefG7KCJdi1NfDXfyfoHJHCX0347KVL3yCRlfKasOBlP/tJDkemsm0RSixn84JvA/Wl8hk6JQg="

    for row in COURSES:
        title, desc, cat, diff, duration, rating, skills, fmt = row

        existing = db.query(Course).filter(
            Course.title == title
        ).first()

        if not existing:
            db.add(Course(
                title=title,
                description=desc,
                category=cat,
                difficulty=diff,
                duration_hours=duration,
                rating=rating,
                skills=skills,
                format=fmt
            ))

    db.commit()