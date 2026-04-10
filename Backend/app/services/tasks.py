from crewai import Task
from app.model.study_models import StudyResult

def create_research_task(agent, topic: str):
    return Task(
        description=f"Conduct comprehensive research on the topic: '{topic}'. "
                    f"Write a highly detailed, accurate, and structured explanation of the entire topic. "
                    f"Focus on foundational concepts, mechanisms, and important details. "
                    f"Format the output strictly in markdown.",
        expected_output="A detailed markdown document containing a deep-dive explanation of the topic.",
        agent=agent
    )

def create_summary_task(agent):
    return Task(
        description="Take the detailed research provided by the Research Agent and completely distill it down "
                    "into a concise, easy-to-understand summary. Keep only the most crucial points. "
                    "Format using bullet points and brief paragraphs.",
        expected_output="A short, simplified summary of the core concepts.",
        agent=agent
    )

def create_quiz_task(agent):
    return Task(
        description="Based on the detailed research and summary, generate exactly 3 practice multiple-choice questions. "
                    "Ensure the questions test the foundational concepts. Provide exactly 4 options for each question, "
                    "with exactly 1 correct answer. Also, provide a short explanation of why the correct answer is right.",
        expected_output="A clean JSON list of 3 quiz questions following the proper schema.",
        agent=agent
    )
