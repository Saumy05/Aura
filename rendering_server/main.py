from fastapi import FastAPI, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
import shutil
import requests
from typing import Optional
from services.animation_service import AnimationService

app = FastAPI(title="Aura AI Rendering Server")
anim_service = AnimationService()

# Allow requests from our React frontend and Node backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "temp_data"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Callback URL for Node.js backend
NODE_BACKEND_URL = "http://localhost:5001/api/assistant/video-ready"

@app.get("/")
async def root():
    return {"status": "online", "message": "Aura's heart is beating! Ready to animate."}

async def process_animation(image_path, audio_path, session_id):
    """Background task to run Wav2Lip and notify the backend."""
    video_url = anim_service.generate_lipsync(image_path, audio_path, session_id)
    if video_url:
        try:
            requests.post(NODE_BACKEND_URL, json={
                "sessionId": session_id,
                "videoUrl": video_url
            })
        except Exception as e:
            print(f"Failed to notify Node backend: {e}")

@app.post("/generate-talking-head")
async def generate_talking_head(
    background_tasks: BackgroundTasks,
    sessionId: str,
    audioUrl: str,
    model_type: str = "wav2lip"
):
    """
    Combines a static image with audio to create a talking head video.
    """
    # 1. Download the audio file from the public folder
    audio_path = os.path.join(UPLOAD_DIR, f"input_audio_{sessionId}.mp3")
    # For local dev, we can just point to the file if it's on the same disk, 
    # but downloading via URL is more robust.
    audio_full_url = f"http://localhost:5173{audioUrl}"
    
    try:
        response = requests.get(audio_full_url)
        with open(audio_path, "wb") as f:
            f.write(response.content)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to fetch audio: {e}")

    # 2. Use the default avatar image for now
    image_path = os.path.abspath("../client/public/aura_girl.png")

    # 3. Queue the heavy processing
    background_tasks.add_task(process_animation, image_path, audio_path, sessionId)

    return {
        "status": "processing",
        "message": "I'm learning how to move my lips to your words! Give me just a few seconds...",
    }


@app.get("/idle-state")
async def get_idle_state():
    """
    Returns pre-rendered idle animations (blinking/breathing).
    """
    return {"message": "I'm just breathing and thinking of you..."}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8080)

