from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime
from enum import Enum
import uuid


# Enums
class UserRole(str, Enum):
    CLIENT = "client"
    ADMIN = "admin"


class ProjectStatus(str, Enum):
    PLANNING = "planning"
    IN_PROGRESS = "in_progress"
    REVIEW = "review"
    COMPLETED = "completed"


class TaskPriority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class TaskStatus(str, Enum):
    TODO = "todo"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"


class PaymentStatus(str, Enum):
    PENDING = "pending"
    PAID = "paid"
    OVERDUE = "overdue"


class MeetingStatus(str, Enum):
    SCHEDULED = "scheduled"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class LeadStatus(str, Enum):
    NEW = "new"
    CONTACTED = "contacted"
    QUALIFIED = "qualified"
    PROPOSAL = "proposal"
    CLOSED = "closed"


# User Models
class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    role: UserRole
    company: Optional[str] = None


class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    company: Optional[str] = None
    role: UserRole = UserRole.CLIENT


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class User(UserBase):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    avatar_url: Optional[str] = None


class UserInDB(User):
    hashed_password: str


# Project Models
class ProjectBase(BaseModel):
    title: str
    description: str
    category: str
    status: ProjectStatus = ProjectStatus.PLANNING
    progress: int = 0
    deadline: Optional[datetime] = None


class ProjectCreate(ProjectBase):
    client_id: str
    designer_id: Optional[str] = None


class Project(ProjectBase):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_id: str
    designer_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# Task Models
class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    priority: TaskPriority = TaskPriority.MEDIUM
    status: TaskStatus = TaskStatus.TODO
    due_date: Optional[datetime] = None


class TaskCreate(TaskBase):
    project_id: Optional[str] = None
    assigned_to: str


class Task(TaskBase):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    project_id: Optional[str] = None
    assigned_to: str
    created_by: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    completed_at: Optional[datetime] = None


# Message Models
class MessageBase(BaseModel):
    content: str
    project_id: Optional[str] = None


class MessageCreate(MessageBase):
    sender_id: str
    recipient_id: str


class Message(MessageBase):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    sender_id: str
    recipient_id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    read: bool = False


# Client Directory Models (for Admin)
class ClientDetailBase(BaseModel):
    email: EmailStr
    full_name: str
    company: str
    phone: Optional[str] = None
    address: Optional[str] = None
    notes: Optional[str] = None


class ClientDetailCreate(ClientDetailBase):
    pass


class ClientDetail(ClientDetailBase):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    total_projects: int = 0
    active_projects: int = 0
    total_spent: float = 0.0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# Finance/Payment Models
class PaymentBase(BaseModel):
    project_id: str
    client_id: str
    amount: float
    description: str
    status: PaymentStatus = PaymentStatus.PENDING
    due_date: Optional[datetime] = None


class PaymentCreate(PaymentBase):
    pass


class Payment(PaymentBase):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    invoice_number: str = Field(default_factory=lambda: f"INV-{str(uuid.uuid4())[:8].upper()}")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    paid_at: Optional[datetime] = None


# Meeting Models
class MeetingBase(BaseModel):
    title: str
    description: Optional[str] = None
    meeting_date: datetime
    duration_minutes: int = 60
    status: MeetingStatus = MeetingStatus.SCHEDULED


class MeetingCreate(MeetingBase):
    client_id: str
    project_id: Optional[str] = None


class Meeting(MeetingBase):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_id: str
    project_id: Optional[str] = None
    created_by: str
    created_at: datetime = Field(default_factory=datetime.utcnow)


# Lead Models
class LeadBase(BaseModel):
    company_name: str
    contact_name: str
    email: EmailStr
    phone: Optional[str] = None
    project_description: Optional[str] = None
    estimated_budget: Optional[float] = None
    status: LeadStatus = LeadStatus.NEW


class LeadCreate(LeadBase):
    pass


class Lead(LeadBase):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_by: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    notes: Optional[str] = None


# Token Model
class Token(BaseModel):
    access_token: str
    token_type: str
    user: User
