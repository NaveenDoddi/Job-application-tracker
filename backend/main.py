from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Text
from sqlalchemy.orm import sessionmaker, declarative_base
from datetime import datetime
import requests
import os
from dotenv import load_dotenv

load_dotenv()

SERPAPI_KEY = os.getenv("SERPAPI_KEY")

DATABASE_URL = "sqlite:///./jobs.db"

engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()


class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    company = Column(String)
    location = Column(String)
    description = Column(Text)
    apply_link = Column(String, unique=True)
    source = Column(String)
    posted_at = Column(String)
    status = Column(String, default="Not Applied")
    created_at = Column(String)


Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ------------------------------------
# FETCH INDIA JOBS FROM GOOGLE JOBS
# ------------------------------------
@app.get("/scrape")
def scrape_jobs():
    db = SessionLocal()

    params = {
        "engine": "google_jobs",
        "q": "Python Developer",
        "location": "India",
        "hl": "en",
        "gl": "in",
        "api_key": SERPAPI_KEY
    }



    response = requests.get("https://serpapi.com/search", params=params)
    
    data = response.json()
    print("AVAILABLE KEYS:", data.keys())

    jobs = data.get("jobs_results", [])

    for item in jobs:

        apply_link = item.get("related_links", [{}])[0].get("link")

        if not apply_link:
            continue

        existing = db.query(Job).filter(Job.apply_link == apply_link).first()
        if existing:
            continue

        new_job = Job(
            title=item.get("title"),
            company=item.get("company_name"),
            location=item.get("location"),
            description=item.get("description"),
            apply_link=apply_link,
            source=item.get("via"),  # 🔥 SOURCE (LinkedIn / Naukri etc.)
            posted_at=item.get("detected_extensions", {}).get("posted_at"),
            status="Not Applied",
            created_at=str(datetime.now())
        )

        db.add(new_job)

    db.commit()
    db.close()

    return {"message": "India Jobs Fetched Successfully"}


# ------------------------------------
# FILTER + PAGINATION
# ------------------------------------
@app.get("/jobs")
def get_jobs(
    search: str = Query(None),
    location: str = Query(None),
    source: str = Query(None),
    page: int = 1,
    limit: int = 10
):
    db = SessionLocal()
    query = db.query(Job)

    if search:
        query = query.filter(Job.title.ilike(f"%{search}%"))

    if location:
        query = query.filter(Job.location.ilike(f"%{location}%"))

    if source:
        query = query.filter(Job.source.ilike(f"%{source}%"))

    total = query.count()

    jobs = query.offset((page - 1) * limit).limit(limit).all()

    db.close()

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "data": jobs
    }


# ------------------------------------
# UPDATE STATUS
# ------------------------------------
@app.put("/update-status/{job_id}")
def update_status(job_id: int, status: str):
    db = SessionLocal()
    job = db.query(Job).filter(Job.id == job_id).first()

    if job:
        job.status = status
        db.commit()

    db.close()
    return {"message": "Status Updated"}


# ------------------------------------
# ANALYTICS
# ------------------------------------
@app.get("/analytics")
def analytics():
    db = SessionLocal()

    total = db.query(Job).count()
    applied = db.query(Job).filter(Job.status == "Applied").count()
    interview = db.query(Job).filter(Job.status == "Interview").count()
    rejected = db.query(Job).filter(Job.status == "Rejected").count()

    db.close()

    return {
        "total_jobs": total,
        "applied": applied,
        "interview": interview,
        "rejected": rejected
    }
