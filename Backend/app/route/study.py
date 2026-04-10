from fastapi import APIRouter, HTTPException
from app.model.study_models import TopicRequest, StudyResult
from app.services.crew import run_study_crew

router = APIRouter()

@router.post("/study", response_model=StudyResult, summary="Generate a study guide using AI crew")
async def generate_study_guide(request: TopicRequest):
    """
    Takes a topic from the user, uses CrewAI to run a sequence of agents 
    (Research -> Summary -> Quiz), and returns the perfectly structured learning material.
    """
    try:
        # CrewAI execution is synchronous and CPU bound since it makes synchronous API calls.
        # Ideally this would be passed to a background task or run in an executor, 
        # but for this testing pipeline we will block and wait for the result.
        result = run_study_crew(request.topic)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
