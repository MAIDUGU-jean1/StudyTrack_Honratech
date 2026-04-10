from pydantic import BaseModel, Field
from typing import List

class TopicRequest(BaseModel):
    topic: str = Field(..., description="The topic the user wants to study")

class QuizQuestion(BaseModel):
    question: str = Field(..., description="The practical quiz question")
    options: List[str] = Field(..., description="List of possible answer options")
    correct_answer: str = Field(..., description="The correct answer from the options")
    explanation: str = Field(..., description="A short explanation of why the answer is correct")

class StudyResult(BaseModel):
    topic: str = Field(..., description="The original topic")
    detailed_explanation: str = Field(..., description="A highly detailed explanation of the topic, usually in markdown format.")
    simplified_summary: str = Field(..., description="A simplified, concise summary of the topic.")
    quiz: List[QuizQuestion] = Field(..., description="A list of multiple choice questions based on the topic.")
