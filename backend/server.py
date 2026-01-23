from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime

# Import models and auth
from models import (
    User, UserCreate, UserLogin, UserRole, Token,
    Project, ProjectCreate, ProjectStatus,
    Task, TaskCreate, TaskStatus,
    Message, MessageCreate,
    Payment, PaymentCreate,
    Meeting, MeetingCreate,
    Lead, LeadCreate,
    ClientDetail, ClientDetailCreate
)
from auth import (
    get_password_hash, verify_password, create_access_token,
    get_current_user_id, get_current_user_role, security
)
from dummy_data import (
    get_dummy_users, get_dummy_projects, get_dummy_tasks,
    get_dummy_messages, get_dummy_payments, get_dummy_meetings,
    get_dummy_leads, get_dummy_client_details,
    TEST_CLIENT_ID, TEST_ADMIN_ID
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(title="Agntix API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ==================== Helper Functions ====================

async def get_user_by_email(email: str):
    """Get user by email from database or dummy data."""
    # Check dummy users first
    dummy_users = get_dummy_users()
    for user in dummy_users:
        if user["email"] == email:
            return user
    
    # Check database
    user = await db.users.find_one({"email": email}, {"_id": 0})
    return user


async def get_user_by_id(user_id: str):
    """Get user by ID from database or dummy data."""
    # Check dummy users first
    dummy_users = get_dummy_users()
    for user in dummy_users:
        if user["id"] == user_id:
            return user
    
    # Check database
    user = await db.users.find_one({"id": user_id}, {"_id": 0})
    return user


def is_test_user(user_id: str) -> bool:
    """Check if user is a test user."""
    return user_id in [TEST_CLIENT_ID, TEST_ADMIN_ID]


# ==================== Authentication Routes ====================

@api_router.post("/auth/signup", response_model=Token)
async def signup(user_data: UserCreate):
    """Register a new user."""
    # Check if user already exists
    existing_user = await get_user_by_email(user_data.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash password and create user
    hashed_password = get_password_hash(user_data.password)
    user_dict = user_data.model_dump()
    user_dict.pop("password")
    
    user = User(**user_dict)
    user_db_dict = user.model_dump()
    user_db_dict["hashed_password"] = hashed_password
    user_db_dict["created_at"] = user_db_dict["created_at"].isoformat()
    
    await db.users.insert_one(user_db_dict)
    
    # Create access token
    access_token = create_access_token(
        data={"sub": user.id, "role": user.role.value}
    )
    
    return Token(access_token=access_token, token_type="bearer", user=user)


@api_router.post("/auth/login", response_model=Token)
async def login(credentials: UserLogin):
    """Login user."""
    # Check for test users with hardcoded password
    if credentials.email in ["test@client.com", "admin@agntix.com"]:
        if credentials.password != "password123":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password"
            )
        
        user_data = await get_user_by_email(credentials.email)
        user = User(**user_data)
        
        # Create access token
        access_token = create_access_token(
            data={"sub": user.id, "role": user.role}
        )
        
        return Token(access_token=access_token, token_type="bearer", user=user)
    
    # Check database for real users
    user_data = await get_user_by_email(credentials.email)
    if not user_data:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    # Verify password
    if not verify_password(credentials.password, user_data.get("hashed_password")):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    user = User(**{k: v for k, v in user_data.items() if k != "hashed_password"})
    
    # Create access token
    access_token = create_access_token(
        data={"sub": user.id, "role": user.role}
    )
    
    return Token(access_token=access_token, token_type="bearer", user=user)


@api_router.get("/auth/me", response_model=User)
async def get_current_user(user_id: str = Depends(get_current_user_id)):
    """Get current user info."""
    user_data = await get_user_by_id(user_id)
    if not user_data:
        raise HTTPException(status_code=404, detail="User not found")
    
    return User(**user_data)


# ==================== Project Routes ====================

@api_router.get("/projects", response_model=List[Project])
async def get_projects(user_id: str = Depends(get_current_user_id)):
    """Get all projects for current user."""
    # Return dummy data for test users
    if is_test_user(user_id):
        return [Project(**p) for p in get_dummy_projects()]
    
    # Get projects from database for real users
    user = await get_user_by_id(user_id)
    if user["role"] == UserRole.ADMIN.value:
        projects = await db.projects.find({}, {"_id": 0}).to_list(100)
    else:
        projects = await db.projects.find({"client_id": user_id}, {"_id": 0}).to_list(100)
    
    return [Project(**p) for p in projects]


@api_router.post("/projects", response_model=Project)
async def create_project(
    project_data: ProjectCreate,
    user_id: str = Depends(get_current_user_id)
):
    """Create a new project."""
    project = Project(**project_data.model_dump())
    project_dict = project.model_dump()
    
    # Convert datetime fields to ISO strings
    for field in ["created_at", "updated_at", "deadline"]:
        if project_dict.get(field):
            project_dict[field] = project_dict[field].isoformat()
    
    await db.projects.insert_one(project_dict)
    return project


@api_router.get("/projects/{project_id}", response_model=Project)
async def get_project(project_id: str, user_id: str = Depends(get_current_user_id)):
    """Get a specific project."""
    # Check dummy data first
    if is_test_user(user_id):
        dummy_projects = get_dummy_projects()
        for p in dummy_projects:
            if p["id"] == project_id:
                return Project(**p)
    
    project = await db.projects.find_one({"id": project_id}, {"_id": 0})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    return Project(**project)


@api_router.put("/projects/{project_id}", response_model=Project)
async def update_project(
    project_id: str,
    project_update: dict,
    user_id: str = Depends(get_current_user_id)
):
    """Update a project."""
    project_update["updated_at"] = datetime.utcnow().isoformat()
    
    result = await db.projects.update_one(
        {"id": project_id},
        {"$set": project_update}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    
    updated_project = await db.projects.find_one({"id": project_id}, {"_id": 0})
    return Project(**updated_project)


# ==================== Task Routes ====================

@api_router.get("/tasks", response_model=List[Task])
async def get_tasks(user_id: str = Depends(get_current_user_id)):
    """Get all tasks for current user."""
    # Return dummy data for test users
    if is_test_user(user_id):
        return [Task(**t) for t in get_dummy_tasks()]
    
    # Get tasks from database
    tasks = await db.tasks.find(
        {"$or": [{"assigned_to": user_id}, {"created_by": user_id}]},
        {"_id": 0}
    ).to_list(100)
    
    return [Task(**t) for t in tasks]


@api_router.post("/tasks", response_model=Task)
async def create_task(
    task_data: TaskCreate,
    user_id: str = Depends(get_current_user_id)
):
    """Create a new task."""
    task_dict = task_data.model_dump()
    task_dict["created_by"] = user_id
    
    task = Task(**task_dict)
    task_dict = task.model_dump()
    
    # Convert datetime fields
    for field in ["created_at", "due_date", "completed_at"]:
        if task_dict.get(field):
            task_dict[field] = task_dict[field].isoformat()
    
    await db.tasks.insert_one(task_dict)
    return task


@api_router.put("/tasks/{task_id}", response_model=Task)
async def update_task(
    task_id: str,
    task_update: dict,
    user_id: str = Depends(get_current_user_id)
):
    """Update a task."""
    if task_update.get("status") == TaskStatus.COMPLETED.value:
        task_update["completed_at"] = datetime.utcnow().isoformat()
    
    result = await db.tasks.update_one(
        {"id": task_id},
        {"$set": task_update}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")
    
    updated_task = await db.tasks.find_one({"id": task_id}, {"_id": 0})
    return Task(**updated_task)


@api_router.delete("/tasks/{task_id}")
async def delete_task(task_id: str, user_id: str = Depends(get_current_user_id)):
    """Delete a task."""
    result = await db.tasks.delete_one({"id": task_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"message": "Task deleted successfully"}


# ==================== Message Routes ====================

@api_router.get("/messages", response_model=List[Message])
async def get_messages(user_id: str = Depends(get_current_user_id)):
    """Get all messages for current user."""
    # Return dummy data for test users
    if is_test_user(user_id):
        return [Message(**m) for m in get_dummy_messages()]
    
    # Get messages from database
    messages = await db.messages.find(
        {"$or": [{"sender_id": user_id}, {"recipient_id": user_id}]},
        {"_id": 0}
    ).sort("created_at", -1).to_list(100)
    
    return [Message(**m) for m in messages]


@api_router.post("/messages", response_model=Message)
async def send_message(
    message_data: MessageCreate,
    user_id: str = Depends(get_current_user_id)
):
    """Send a new message."""
    message = Message(**message_data.model_dump())
    message_dict = message.model_dump()
    message_dict["created_at"] = message_dict["created_at"].isoformat()
    
    await db.messages.insert_one(message_dict)
    return message


@api_router.put("/messages/{message_id}/read")
async def mark_message_read(message_id: str, user_id: str = Depends(get_current_user_id)):
    """Mark a message as read."""
    result = await db.messages.update_one(
        {"id": message_id, "recipient_id": user_id},
        {"$set": {"read": True}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Message not found")
    
    return {"message": "Message marked as read"}


# ==================== Payment Routes ====================

@api_router.get("/payments", response_model=List[Payment])
async def get_payments(user_id: str = Depends(get_current_user_id)):
    """Get all payments."""
    user = await get_user_by_id(user_id)
    
    # Return dummy data for test users
    if is_test_user(user_id):
        return [Payment(**p) for p in get_dummy_payments()]
    
    # Get payments from database
    if user["role"] == UserRole.ADMIN.value:
        payments = await db.payments.find({}, {"_id": 0}).to_list(100)
    else:
        payments = await db.payments.find({"client_id": user_id}, {"_id": 0}).to_list(100)
    
    return [Payment(**p) for p in payments]


@api_router.post("/payments", response_model=Payment)
async def create_payment(
    payment_data: PaymentCreate,
    user_id: str = Depends(get_current_user_id)
):
    """Create a new payment."""
    payment = Payment(**payment_data.model_dump())
    payment_dict = payment.model_dump()
    
    # Convert datetime fields
    for field in ["created_at", "due_date", "paid_at"]:
        if payment_dict.get(field):
            payment_dict[field] = payment_dict[field].isoformat()
    
    await db.payments.insert_one(payment_dict)
    return payment


# ==================== Meeting Routes ====================

@api_router.get("/meetings", response_model=List[Meeting])
async def get_meetings(user_id: str = Depends(get_current_user_id)):
    """Get all meetings."""
    # Return dummy data for test users
    if is_test_user(user_id):
        return [Meeting(**m) for m in get_dummy_meetings()]
    
    # Get meetings from database
    user = await get_user_by_id(user_id)
    if user["role"] == UserRole.ADMIN.value:
        meetings = await db.meetings.find({}, {"_id": 0}).to_list(100)
    else:
        meetings = await db.meetings.find({"client_id": user_id}, {"_id": 0}).to_list(100)
    
    return [Meeting(**m) for m in meetings]


@api_router.post("/meetings", response_model=Meeting)
async def create_meeting(
    meeting_data: MeetingCreate,
    user_id: str = Depends(get_current_user_id)
):
    """Create a new meeting."""
    meeting_dict = meeting_data.model_dump()
    meeting_dict["created_by"] = user_id
    
    meeting = Meeting(**meeting_dict)
    meeting_dict = meeting.model_dump()
    
    # Convert datetime fields
    for field in ["created_at", "meeting_date"]:
        if meeting_dict.get(field):
            meeting_dict[field] = meeting_dict[field].isoformat()
    
    await db.meetings.insert_one(meeting_dict)
    return meeting


@api_router.put("/meetings/{meeting_id}", response_model=Meeting)
async def update_meeting(
    meeting_id: str,
    meeting_update: dict,
    user_id: str = Depends(get_current_user_id)
):
    """Update a meeting."""
    result = await db.meetings.update_one(
        {"id": meeting_id},
        {"$set": meeting_update}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Meeting not found")
    
    updated_meeting = await db.meetings.find_one({"id": meeting_id}, {"_id": 0})
    return Meeting(**updated_meeting)


# ==================== Lead Routes (Admin Only) ====================

@api_router.get("/leads", response_model=List[Lead])
async def get_leads(user_id: str = Depends(get_current_user_id)):
    """Get all leads (Admin only)."""
    user = await get_user_by_id(user_id)
    if user["role"] != UserRole.ADMIN.value:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    # Return dummy data for test users
    if is_test_user(user_id):
        return [Lead(**l) for l in get_dummy_leads()]
    
    # Get leads from database
    leads = await db.leads.find({}, {"_id": 0}).to_list(100)
    return [Lead(**l) for l in leads]


@api_router.post("/leads", response_model=Lead)
async def create_lead(
    lead_data: LeadCreate,
    user_id: str = Depends(get_current_user_id)
):
    """Create a new lead (Admin only)."""
    user = await get_user_by_id(user_id)
    if user["role"] != UserRole.ADMIN.value:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    lead_dict = lead_data.model_dump()
    lead_dict["created_by"] = user_id
    
    lead = Lead(**lead_dict)
    lead_dict = lead.model_dump()
    
    # Convert datetime fields
    for field in ["created_at", "updated_at"]:
        if lead_dict.get(field):
            lead_dict[field] = lead_dict[field].isoformat()
    
    await db.leads.insert_one(lead_dict)
    return lead


@api_router.put("/leads/{lead_id}", response_model=Lead)
async def update_lead(
    lead_id: str,
    lead_update: dict,
    user_id: str = Depends(get_current_user_id)
):
    """Update a lead (Admin only)."""
    user = await get_user_by_id(user_id)
    if user["role"] != UserRole.ADMIN.value:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    lead_update["updated_at"] = datetime.utcnow().isoformat()
    
    result = await db.leads.update_one(
        {"id": lead_id},
        {"$set": lead_update}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    updated_lead = await db.leads.find_one({"id": lead_id}, {"_id": 0})
    return Lead(**updated_lead)


# ==================== Client Directory Routes (Admin Only) ====================

@api_router.get("/clients", response_model=List[ClientDetail])
async def get_clients(user_id: str = Depends(get_current_user_id)):
    """Get all clients (Admin only)."""
    user = await get_user_by_id(user_id)
    if user["role"] != UserRole.ADMIN.value:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    # Return dummy data for test users
    if is_test_user(user_id):
        return [ClientDetail(**c) for c in get_dummy_client_details()]
    
    # Get clients from database
    clients = await db.client_details.find({}, {"_id": 0}).to_list(100)
    return [ClientDetail(**c) for c in clients]


@api_router.post("/clients", response_model=ClientDetail)
async def create_client(
    client_data: ClientDetailCreate,
    user_id: str = Depends(get_current_user_id)
):
    """Create a new client (Admin only)."""
    user = await get_user_by_id(user_id)
    if user["role"] != UserRole.ADMIN.value:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    # Find or create user
    existing_user = await get_user_by_email(client_data.email)
    if existing_user:
        user_id = existing_user["id"]
    else:
        # Create basic user record
        new_user = User(
            email=client_data.email,
            full_name=client_data.full_name,
            role=UserRole.CLIENT,
            company=client_data.company
        )
        user_dict = new_user.model_dump()
        user_dict["created_at"] = user_dict["created_at"].isoformat()
        await db.users.insert_one(user_dict)
        user_id = new_user.id
    
    client_dict = client_data.model_dump()
    client_dict["user_id"] = user_id
    
    client = ClientDetail(**client_dict)
    client_dict = client.model_dump()
    
    # Convert datetime fields
    for field in ["created_at", "updated_at"]:
        if client_dict.get(field):
            client_dict[field] = client_dict[field].isoformat()
    
    await db.client_details.insert_one(client_dict)
    return client


@api_router.get("/clients/{client_id}", response_model=ClientDetail)
async def get_client(client_id: str, user_id: str = Depends(get_current_user_id)):
    """Get a specific client (Admin only)."""
    user = await get_user_by_id(user_id)
    if user["role"] != UserRole.ADMIN.value:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    # Check dummy data first
    if is_test_user(user_id):
        dummy_clients = get_dummy_client_details()
        for c in dummy_clients:
            if c["id"] == client_id:
                return ClientDetail(**c)
    
    client = await db.client_details.find_one({"id": client_id}, {"_id": 0})
    if not client:
        raise HTTPException(status_code=404, detail="Client not found")
    
    return ClientDetail(**client)


@api_router.put("/clients/{client_id}", response_model=ClientDetail)
async def update_client(
    client_id: str,
    client_update: dict,
    user_id: str = Depends(get_current_user_id)
):
    """Update a client (Admin only)."""
    user = await get_user_by_id(user_id)
    if user["role"] != UserRole.ADMIN.value:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    client_update["updated_at"] = datetime.utcnow().isoformat()
    
    result = await db.client_details.update_one(
        {"id": client_id},
        {"$set": client_update}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Client not found")
    
    updated_client = await db.client_details.find_one({"id": client_id}, {"_id": 0})
    return ClientDetail(**updated_client)


# ==================== Dashboard Stats Routes ====================

@api_router.get("/stats/dashboard")
async def get_dashboard_stats(user_id: str = Depends(get_current_user_id)):
    """Get dashboard statistics."""
    user = await get_user_by_id(user_id)
    
    if user["role"] == UserRole.ADMIN.value:
        # Admin stats
        if is_test_user(user_id):
            return {
                "active_clients": 24,
                "total_revenue": 142800,
                "tasks_today": 12,
                "pending_projects": 7,
                "total_projects": len(get_dummy_projects()),
                "completed_projects": 15,
                "active_leads": len([l for l in get_dummy_leads() if l["status"] != LeadStatus.CLOSED.value])
            }
        
        # Real admin stats from database
        total_clients = await db.users.count_documents({"role": UserRole.CLIENT.value})
        total_projects = await db.projects.count_documents({})
        active_projects = await db.projects.count_documents({"status": {"$ne": ProjectStatus.COMPLETED.value}})
        
        # Calculate revenue
        payments = await db.payments.find({"status": "paid"}, {"_id": 0}).to_list(1000)
        total_revenue = sum(p.get("amount", 0) for p in payments)
        
        return {
            "active_clients": total_clients,
            "total_revenue": total_revenue,
            "tasks_today": 0,  # Would need to calculate based on due_date
            "pending_projects": active_projects,
            "total_projects": total_projects
        }
    else:
        # Client stats
        if is_test_user(user_id):
            projects = get_dummy_projects()
            tasks = get_dummy_tasks()
            return {
                "active_projects": len([p for p in projects if p["status"] != ProjectStatus.COMPLETED.value]),
                "total_projects": len(projects),
                "pending_tasks": len([t for t in tasks if t["status"] != TaskStatus.COMPLETED.value]),
                "completed_tasks": len([t for t in tasks if t["status"] == TaskStatus.COMPLETED.value])
            }
        
        # Real client stats from database
        total_projects = await db.projects.count_documents({"client_id": user_id})
        active_projects = await db.projects.count_documents({
            "client_id": user_id,
            "status": {"$ne": ProjectStatus.COMPLETED.value}
        })
        
        return {
            "active_projects": active_projects,
            "total_projects": total_projects,
            "pending_tasks": 0,
            "completed_tasks": 0
        }


# Include the router in the main app
app.include_router(api_router)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
