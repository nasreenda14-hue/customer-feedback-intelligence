from fastapi import FastAPI
import joblib
from pydantic import BaseModel,Field,field_validator

app = FastAPI()

class ReviewRequest(BaseModel):
    review: str = Field(min_length=1)

    @field_validator("review")
    @classmethod
    def clean_review(cls, value):
        cleaned_value = value.strip()

        if not cleaned_value:
            raise ValueError("Review cannot be empty")

        return cleaned_value

pipeline = joblib.load(
    "artifacts/sentiment_pipeline.joblib"
)

@app.post("/predict")
def predict_sentiment(request: ReviewRequest):
    prediction = pipeline.predict([request.review])[0]

    return {
        "review": request.review,
        "sentiment": prediction
        }