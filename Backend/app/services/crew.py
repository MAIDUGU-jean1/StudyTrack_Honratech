import json
from crewai import Crew, Process
from app.services.agents import create_research_agent, create_summarizer_agent, create_quiz_agent
from app.services.tasks import create_research_task, create_summary_task, create_quiz_task
from app.model.study_models import StudyResult

def run_study_crew(topic: str) -> StudyResult:
    # 1. Initialize Agents
    researcher = create_research_agent()
    summarizer = create_summarizer_agent()
    quiz_master = create_quiz_agent()
    
    # 2. Initialize Tasks
    # The tasks process sequentially by default.
    research_task = create_research_task(researcher, topic)
    summary_task = create_summary_task(summarizer)
    
    # We want the final quiz task to structure the output using the Pydantic model for exactly the list of questions
    quiz_task = create_quiz_task(quiz_master)

    # 3. Form the Crew
    crew = Crew(
        agents=[researcher, summarizer, quiz_master],
        tasks=[research_task, summary_task, quiz_task],
        process=Process.sequential, 
        verbose=True
    )

    # 4. Execute the Crew Workflow
    print(f"Starting Crew execution for topic: {topic}")
    crew.kickoff()
    
    # 5. Extract Results
    # CrewAI tasks store off their specific outputs when they finish
    explanation_output = research_task.output.raw
    summary_output = summary_task.output.raw
    quiz_output_raw = quiz_task.output.raw
    
    # Clean up JSON logic in case GenAI wraps in ```json
    try:
        cleaned_json = quiz_output_raw.replace('```json', '').replace('```', '').strip()
        quiz_data = json.loads(cleaned_json)
    except Exception as e:
        print(f"Failed to parse JSON from quiz agent: {e}")
        quiz_data = [] # Fallback if model doesn't strictly follow JSON output

    # 6. Format and Return
    return StudyResult(
        topic=topic,
        detailed_explanation=explanation_output,
        simplified_summary=summary_output,
        quiz=quiz_data
    )
