from crewai import Agent, LLM
from app.config import settings
import os

# Litellm (which CrewAI uses under the hood) expects GEMINI_API_KEY
if settings.GOOGLE_API_KEY:
    os.environ["GEMINI_API_KEY"] = settings.GOOGLE_API_KEY

def get_llm():
    # Using LiteLLM's standard format for Gemini models.
    return LLM(model="gemini/gemini-1.5-flash", temperature=0.7)

def create_research_agent():
    return Agent(
        role="Expert Topic Researcher",
        goal="Provide a highly detailed and accurate explanation on the given topic {topic}",
        backstory=(
            "You are a highly knowledgeable academic researcher. Your expertise lies in breaking down "
            "any subject matter into comprehensive, accurate, and structured academic explanations. "
            "You focus on depth, clarity, and providing a thorough understanding of the foundational concepts."
        ),
        llm=get_llm(),
        allow_delegation=False,
        verbose=True
    )

def create_summarizer_agent():
    return Agent(
        role="Content Simplifier",
        goal="Distill detailed explanations into concise, easy-to-understand summaries",
        backstory=(
            "You are an expert communicator who specializes in 'ELI5' (Explain Like I'm 5) "
            "and simplification techniques. You take complex, detailed research and convert it "
            "into bite-sized, engaging summaries that anyone can understand quickly."
        ),
        llm=get_llm(),
        allow_delegation=False,
        verbose=True
    )

def create_quiz_agent():
    return Agent(
        role="Educational Assessment Creator",
        goal="Generate multiple-choice practice questions based on the provided material",
        backstory=(
            "You are a skilled educator and instructional designer. Your specialty is creating "
            "challenging yet fair multiple-choice questions that test a student's comprehension "
            "and retention of the material they just read."
        ),
        llm=get_llm(),
        allow_delegation=False,
        verbose=True
    )
