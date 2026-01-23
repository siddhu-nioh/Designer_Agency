from datetime import datetime, timedelta
from models import (
    UserRole, ProjectStatus, TaskStatus, TaskPriority, 
    PaymentStatus, MeetingStatus, LeadStatus
)
import uuid


# Test User IDs
TEST_CLIENT_ID = "test-client-001"
TEST_ADMIN_ID = "test-admin-001"


def get_dummy_users():
    """Get dummy users for testing."""
    return [
        {
            "id": TEST_CLIENT_ID,
            "email": "test@client.com",
            "full_name": "Juan Manuel",
            "role": UserRole.CLIENT.value,
            "company": "Tech Innovations Inc.",
            "created_at": datetime.utcnow().isoformat(),
            "avatar_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuA0C92rC9m6Cp1ycuYXJu3OueOxLWkWh9XpZNmBIKCbQpRc2JfhZlUwge_vmv5kjDVBtMk_f7tbuNqqen0lcRelIkAJvGgj_9kP9_PQ9D8PJE84b-1wWLl-ZVslVRnwlgznSEhI23xEAuRb8pBMRx9YwdNhtZdMwNhL1dTt32jaRXG-qfbHOab4zzLKE3IBo_MP7HD6S38m76wfvKFh3Iy6GKEwP5tnILaAA6osUu4RhQDOJ_bt2r8EzFfh39c_sODAjoTMUb9bhro"
        },
        {
            "id": TEST_ADMIN_ID,
            "email": "admin@agntix.com",
            "full_name": "Alex Rivers",
            "role": UserRole.ADMIN.value,
            "company": "Agntix Digital Agency",
            "created_at": datetime.utcnow().isoformat(),
            "avatar_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuBOfhGXDsgtFod9JBBrVk6gWXzuyEx_j8ojzPM2Mwnm7DsR3tR5sm3gKuvGjFAvKiFQYsl8U97e3AGiEH-l5Xvbusqbm5IBhunuHkhzIgIcCKVMuM82bvim4xnmWOPlORL1aMrtvJjt4ludDbJ5nF0e3MeyVTf16PpzK7gLlDAeFBO7el04bzppauLXHl4lKccFiRmuuosgbR5_uk-1UJ7FxcOBJc_3I0np71Th3azSUiOyi4aphCOEnqSfzp9z8223CLf9zP7Uxqw"
        }
    ]


def get_dummy_projects():
    """Get dummy projects for testing."""
    return [
        {
            "id": str(uuid.uuid4()),
            "title": "Agntix Platform",
            "description": "High Fidelity Mockups and UI Design",
            "category": "UI Design",
            "status": ProjectStatus.IN_PROGRESS.value,
            "progress": 74,
            "client_id": TEST_CLIENT_ID,
            "designer_id": TEST_ADMIN_ID,
            "deadline": (datetime.utcnow() + timedelta(days=15)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=30)).isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Mobile App API",
            "description": "Backend Infrastructure Development",
            "category": "Development",
            "status": ProjectStatus.IN_PROGRESS.value,
            "progress": 45,
            "client_id": TEST_CLIENT_ID,
            "designer_id": TEST_ADMIN_ID,
            "deadline": (datetime.utcnow() + timedelta(days=30)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=20)).isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Brand Identity Kit",
            "description": "Complete branding package including logo, colors, and guidelines",
            "category": "Branding",
            "status": ProjectStatus.REVIEW.value,
            "progress": 90,
            "client_id": TEST_CLIENT_ID,
            "designer_id": TEST_ADMIN_ID,
            "deadline": (datetime.utcnow() + timedelta(days=5)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=45)).isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "E-commerce Website",
            "description": "Full-stack e-commerce solution",
            "category": "Web Development",
            "status": ProjectStatus.PLANNING.value,
            "progress": 15,
            "client_id": TEST_CLIENT_ID,
            "designer_id": TEST_ADMIN_ID,
            "deadline": (datetime.utcnow() + timedelta(days=60)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=5)).isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        }
    ]


def get_dummy_tasks():
    """Get dummy tasks for testing."""
    projects = get_dummy_projects()
    return [
        {
            "id": str(uuid.uuid4()),
            "title": "Review Branding Guidelines",
            "description": "Review and approve final branding materials",
            "priority": TaskPriority.HIGH.value,
            "status": TaskStatus.TODO.value,
            "project_id": projects[2]["id"],
            "assigned_to": TEST_CLIENT_ID,
            "created_by": TEST_ADMIN_ID,
            "due_date": (datetime.utcnow() + timedelta(days=1)).isoformat(),
            "created_at": datetime.utcnow().isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Project Kickoff Meeting",
            "description": "Discuss project requirements and timeline",
            "priority": TaskPriority.MEDIUM.value,
            "status": TaskStatus.TODO.value,
            "project_id": projects[0]["id"],
            "assigned_to": TEST_CLIENT_ID,
            "created_by": TEST_ADMIN_ID,
            "due_date": datetime.utcnow().isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=1)).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Logo Concept Approval",
            "description": "Logo designs completed and approved",
            "priority": TaskPriority.HIGH.value,
            "status": TaskStatus.COMPLETED.value,
            "project_id": projects[2]["id"],
            "assigned_to": TEST_CLIENT_ID,
            "created_by": TEST_ADMIN_ID,
            "due_date": (datetime.utcnow() - timedelta(days=3)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=7)).isoformat(),
            "completed_at": (datetime.utcnow() - timedelta(days=2)).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Design Homepage Mockup",
            "description": "Create high-fidelity mockup for homepage",
            "priority": TaskPriority.HIGH.value,
            "status": TaskStatus.IN_PROGRESS.value,
            "project_id": projects[0]["id"],
            "assigned_to": TEST_ADMIN_ID,
            "created_by": TEST_ADMIN_ID,
            "due_date": (datetime.utcnow() + timedelta(days=3)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=2)).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "API Endpoint Documentation",
            "description": "Document all API endpoints",
            "priority": TaskPriority.MEDIUM.value,
            "status": TaskStatus.IN_PROGRESS.value,
            "project_id": projects[1]["id"],
            "assigned_to": TEST_ADMIN_ID,
            "created_by": TEST_ADMIN_ID,
            "due_date": (datetime.utcnow() + timedelta(days=7)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=5)).isoformat()
        }
    ]


def get_dummy_messages():
    """Get dummy messages for testing."""
    return [
        {
            "id": str(uuid.uuid4()),
            "content": "Hey Alex! Just checking in on the progress of the Agntix Platform project. Looking great so far!",
            "sender_id": TEST_CLIENT_ID,
            "recipient_id": TEST_ADMIN_ID,
            "project_id": get_dummy_projects()[0]["id"],
            "created_at": (datetime.utcnow() - timedelta(hours=5)).isoformat(),
            "read": True
        },
        {
            "id": str(uuid.uuid4()),
            "content": "Thanks Juan! We're making excellent progress. The UI mockups are about 74% complete. I'll have the next iteration ready for your review by tomorrow.",
            "sender_id": TEST_ADMIN_ID,
            "recipient_id": TEST_CLIENT_ID,
            "project_id": get_dummy_projects()[0]["id"],
            "created_at": (datetime.utcnow() - timedelta(hours=4)).isoformat(),
            "read": True
        },
        {
            "id": str(uuid.uuid4()),
            "content": "Perfect! Also, can we schedule a call to discuss the e-commerce project requirements?",
            "sender_id": TEST_CLIENT_ID,
            "recipient_id": TEST_ADMIN_ID,
            "project_id": get_dummy_projects()[3]["id"],
            "created_at": (datetime.utcnow() - timedelta(hours=2)).isoformat(),
            "read": False
        },
        {
            "id": str(uuid.uuid4()),
            "content": "The branding guidelines are ready for final review. Please check the attached files and let me know if you need any revisions.",
            "sender_id": TEST_ADMIN_ID,
            "recipient_id": TEST_CLIENT_ID,
            "project_id": get_dummy_projects()[2]["id"],
            "created_at": (datetime.utcnow() - timedelta(hours=1)).isoformat(),
            "read": False
        }
    ]


def get_dummy_payments():
    """Get dummy payments for testing."""
    projects = get_dummy_projects()
    return [
        {
            "id": str(uuid.uuid4()),
            "invoice_number": "INV-A7B2C3D4",
            "project_id": projects[2]["id"],
            "client_id": TEST_CLIENT_ID,
            "amount": 5000.00,
            "description": "Brand Identity Kit - Final Payment",
            "status": PaymentStatus.PAID.value,
            "due_date": (datetime.utcnow() - timedelta(days=5)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=10)).isoformat(),
            "paid_at": (datetime.utcnow() - timedelta(days=3)).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "invoice_number": "INV-E5F6G7H8",
            "project_id": projects[0]["id"],
            "client_id": TEST_CLIENT_ID,
            "amount": 7500.00,
            "description": "Agntix Platform - Phase 2 Payment",
            "status": PaymentStatus.PENDING.value,
            "due_date": (datetime.utcnow() + timedelta(days=7)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=2)).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "invoice_number": "INV-I9J0K1L2",
            "project_id": projects[1]["id"],
            "client_id": TEST_CLIENT_ID,
            "amount": 6000.00,
            "description": "Mobile App API - Milestone 1",
            "status": PaymentStatus.PAID.value,
            "due_date": (datetime.utcnow() - timedelta(days=15)).isoformat(),
            "created_at": (datetime.utcnow() - timedelta(days=20)).isoformat(),
            "paid_at": (datetime.utcnow() - timedelta(days=14)).isoformat()
        }
    ]


def get_dummy_meetings():
    """Get dummy meetings for testing."""
    projects = get_dummy_projects()
    return [
        {
            "id": str(uuid.uuid4()),
            "title": "Design Review: TechFlow",
            "description": "Review current design progress and discuss next steps",
            "meeting_date": (datetime.utcnow().replace(hour=9, minute=30, second=0, microsecond=0) + timedelta(days=1)).isoformat(),
            "duration_minutes": 60,
            "status": MeetingStatus.SCHEDULED.value,
            "client_id": TEST_CLIENT_ID,
            "project_id": projects[0]["id"],
            "created_by": TEST_ADMIN_ID,
            "created_at": datetime.utcnow().isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Client Intro: E-commerce Project",
            "description": "Initial meeting to discuss e-commerce requirements",
            "meeting_date": (datetime.utcnow().replace(hour=11, minute=0, second=0, microsecond=0) + timedelta(days=1)).isoformat(),
            "duration_minutes": 45,
            "status": MeetingStatus.SCHEDULED.value,
            "client_id": TEST_CLIENT_ID,
            "project_id": projects[3]["id"],
            "created_by": TEST_ADMIN_ID,
            "created_at": datetime.utcnow().isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Team Weekly Sync",
            "description": "Weekly sync meeting with the team",
            "meeting_date": (datetime.utcnow().replace(hour=14, minute=30, second=0, microsecond=0) + timedelta(days=1)).isoformat(),
            "duration_minutes": 30,
            "status": MeetingStatus.SCHEDULED.value,
            "client_id": TEST_CLIENT_ID,
            "created_by": TEST_ADMIN_ID,
            "created_at": datetime.utcnow().isoformat()
        }
    ]


def get_dummy_leads():
    """Get dummy leads for testing."""
    return [
        {
            "id": str(uuid.uuid4()),
            "company_name": "GreenLeaf Organics",
            "contact_name": "Sarah Johnson",
            "email": "sarah@greenleaf.com",
            "phone": "+1 (555) 123-4567",
            "project_description": "New website redesign with e-commerce integration",
            "estimated_budget": 15000.00,
            "status": LeadStatus.QUALIFIED.value,
            "created_by": TEST_ADMIN_ID,
            "created_at": (datetime.utcnow() - timedelta(days=3)).isoformat(),
            "updated_at": datetime.utcnow().isoformat(),
            "notes": "Very interested, follow up next week"
        },
        {
            "id": str(uuid.uuid4()),
            "company_name": "TechStart Solutions",
            "contact_name": "Michael Chen",
            "email": "m.chen@techstart.io",
            "phone": "+1 (555) 987-6543",
            "project_description": "Mobile app development for fintech startup",
            "estimated_budget": 50000.00,
            "status": LeadStatus.PROPOSAL.value,
            "created_by": TEST_ADMIN_ID,
            "created_at": (datetime.utcnow() - timedelta(days=7)).isoformat(),
            "updated_at": datetime.utcnow().isoformat(),
            "notes": "Proposal sent, waiting for response"
        },
        {
            "id": str(uuid.uuid4()),
            "company_name": "Urban Fitness Co.",
            "contact_name": "Emma Rodriguez",
            "email": "emma@urbanfitness.com",
            "phone": "+1 (555) 246-8135",
            "project_description": "Brand identity and marketing materials",
            "estimated_budget": 8000.00,
            "status": LeadStatus.NEW.value,
            "created_by": TEST_ADMIN_ID,
            "created_at": (datetime.utcnow() - timedelta(days=1)).isoformat(),
            "updated_at": (datetime.utcnow() - timedelta(days=1)).isoformat(),
            "notes": "Initial inquiry received"
        }
    ]


def get_dummy_client_details():
    """Get dummy client details for admin's client directory."""
    return [
        {
            "id": str(uuid.uuid4()),
            "user_id": TEST_CLIENT_ID,
            "email": "test@client.com",
            "full_name": "Juan Manuel",
            "company": "Tech Innovations Inc.",
            "phone": "+1 (555) 111-2222",
            "address": "123 Innovation Drive, San Francisco, CA 94105",
            "notes": "Premium client, excellent communication",
            "total_projects": 4,
            "active_projects": 4,
            "total_spent": 18500.00,
            "created_at": (datetime.utcnow() - timedelta(days=90)).isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        }
    ]
