from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import jwt
from passlib.context import CryptContext
import razorpay
from twilio.rest import Client as TwilioClient

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()
JWT_SECRET = os.getenv("JWT_SECRET", "jaga-secret-key-change-in-production")
JWT_ALGORITHM = "HS256"

# Razorpay client (test mode)
razorpay_client = razorpay.Client(
    auth=(
        os.getenv("RAZORPAY_KEY_ID", "rzp_test_placeholder"),
        os.getenv("RAZORPAY_KEY_SECRET", "secret_placeholder")
    )
)

# Twilio client
twilio_client = None
if os.getenv("TWILIO_ACCOUNT_SID") and os.getenv("TWILIO_AUTH_TOKEN"):
    twilio_client = TwilioClient(
        os.getenv("TWILIO_ACCOUNT_SID"),
        os.getenv("TWILIO_AUTH_TOKEN")
    )

app = FastAPI()
api_router = APIRouter(prefix="/api")

# ============ MODELS ============

class MenuItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    price: float
    category: str
    image_url: Optional[str] = None
    available: bool = True

class MenuItemCreate(BaseModel):
    name: str
    description: str
    price: float
    category: str
    image_url: Optional[str] = None
    available: bool = True

class TableReservation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    date: str
    time: str
    guests: int
    location: str
    special_requests: Optional[str] = None
    status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class TableReservationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    date: str
    time: str
    guests: int
    location: str
    special_requests: Optional[str] = None

class PartyHallBooking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    event_type: str
    date: str
    time: str
    guests: int
    catering: bool = False
    decor_package: Optional[str] = None
    special_requests: Optional[str] = None
    status: str = "pending"
    payment_status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class PartyHallBookingCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    event_type: str
    date: str
    time: str
    guests: int
    catering: bool = False
    decor_package: Optional[str] = None
    special_requests: Optional[str] = None

class StayBooking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    room_type: str
    check_in: str
    check_out: str
    guests: int
    total_price: float
    status: str = "pending"
    payment_status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class StayBookingCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    room_type: str
    check_in: str
    check_out: str
    guests: int
    total_price: float

class AdminUser(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    password_hash: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class AdminLogin(BaseModel):
    email: EmailStr
    password: str

class AdminCreate(BaseModel):
    email: EmailStr
    password: str

class PaymentOrder(BaseModel):
    amount: int
    currency: str = "INR"
    receipt: str

class BlockedDate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    date: str
    location: str
    reason: Optional[str] = None

class BlockedDateCreate(BaseModel):
    date: str
    location: str
    reason: Optional[str] = None

# ============ AUTH HELPERS ============

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(days=7)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_admin(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        admin_id = payload.get("sub")
        if admin_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        admin = await db.admins.find_one({"id": admin_id}, {"_id": 0})
        if not admin:
            raise HTTPException(status_code=401, detail="Admin not found")
        return admin
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

# ============ TWILIO HELPER ============

async def send_booking_notification(phone: str, message: str):
    """Send SMS/WhatsApp notification (mocked if Twilio not configured)"""
    if twilio_client and os.getenv("TWILIO_PHONE_NUMBER"):
        try:
            twilio_client.messages.create(
                body=message,
                from_=os.getenv("TWILIO_PHONE_NUMBER"),
                to=phone
            )
            return True
        except Exception as e:
            logging.error(f"Twilio error: {e}")
            return False
    else:
        logging.info(f"Mock SMS sent to {phone}: {message}")
        return True

# ============ ROUTES ============

@api_router.get("/")
async def root():
    return {"message": "JAGA API - Drink. Dine. Stay."}

# Menu Routes
@api_router.get("/menu", response_model=List[MenuItem])
async def get_menu(category: Optional[str] = None):
    query = {} if not category else {"category": category}
    items = await db.menu_items.find(query, {"_id": 0}).to_list(1000)
    return items

@api_router.post("/menu", response_model=MenuItem)
async def create_menu_item(item: MenuItemCreate, admin: dict = Depends(get_current_admin)):
    menu_item = MenuItem(**item.model_dump())
    await db.menu_items.insert_one(menu_item.model_dump())
    return menu_item

@api_router.put("/menu/{item_id}", response_model=MenuItem)
async def update_menu_item(item_id: str, item: MenuItemCreate, admin: dict = Depends(get_current_admin)):
    updated_item = MenuItem(id=item_id, **item.model_dump())
    result = await db.menu_items.update_one(
        {"id": item_id},
        {"$set": updated_item.model_dump()}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Menu item not found")
    return updated_item

@api_router.delete("/menu/{item_id}")
async def delete_menu_item(item_id: str, admin: dict = Depends(get_current_admin)):
    result = await db.menu_items.delete_one({"id": item_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Menu item not found")
    return {"message": "Menu item deleted"}

# Table Reservation Routes
@api_router.post("/reservations/table", response_model=TableReservation)
async def create_table_reservation(reservation: TableReservationCreate):
    new_reservation = TableReservation(**reservation.model_dump())
    await db.table_reservations.insert_one(new_reservation.model_dump())
    
    # Send notification with Kanglish
    message = f"Namaskara {reservation.name}! Table reserve maadidvi 👍 at Jāga, Nagarbhavi for {reservation.date} at {reservation.time}. See you soon!"
    await send_booking_notification(reservation.phone, message)
    
    return new_reservation

@api_router.get("/reservations/table", response_model=List[TableReservation])
async def get_table_reservations(admin: dict = Depends(get_current_admin)):
    reservations = await db.table_reservations.find({}, {"_id": 0}).to_list(1000)
    return reservations

@api_router.put("/reservations/table/{reservation_id}/status")
async def update_reservation_status(reservation_id: str, status: str, admin: dict = Depends(get_current_admin)):
    result = await db.table_reservations.update_one(
        {"id": reservation_id},
        {"$set": {"status": status}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Reservation not found")
    return {"message": "Status updated"}

# Party Hall Booking Routes
@api_router.post("/bookings/party-hall", response_model=PartyHallBooking)
async def create_party_hall_booking(booking: PartyHallBookingCreate):
    new_booking = PartyHallBooking(**booking.model_dump())
    await db.party_hall_bookings.insert_one(new_booking.model_dump())
    
    message = f"Namaskara {booking.name}! Party hall booking received for {booking.date} at Jāga, Nagarbhavi. Full chill maadi! We'll confirm soon 🎉"
    await send_booking_notification(booking.phone, message)
    
    return new_booking

@api_router.get("/bookings/party-hall", response_model=List[PartyHallBooking])
async def get_party_hall_bookings(admin: dict = Depends(get_current_admin)):
    bookings = await db.party_hall_bookings.find({}, {"_id": 0}).to_list(1000)
    return bookings

@api_router.put("/bookings/party-hall/{booking_id}/status")
async def update_party_hall_status(booking_id: str, status: str, admin: dict = Depends(get_current_admin)):
    result = await db.party_hall_bookings.update_one(
        {"id": booking_id},
        {"$set": {"status": status}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Booking not found")
    return {"message": "Status updated"}

# Stay Booking Routes
@api_router.post("/bookings/stay", response_model=StayBooking)
async def create_stay_booking(booking: StayBookingCreate):
    new_booking = StayBooking(**booking.model_dump())
    await db.stay_bookings.insert_one(new_booking.model_dump())
    
    message = f"Namaskara {booking.name}! Nimma room ready ide ✨ at Jāga, Nagarbhavi from {booking.check_in} to {booking.check_out}. Relax aagi enjoy maadi!"
    await send_booking_notification(booking.phone, message)
    
    return new_booking

@api_router.get("/bookings/stay", response_model=List[StayBooking])
async def get_stay_bookings(admin: dict = Depends(get_current_admin)):
    bookings = await db.stay_bookings.find({}, {"_id": 0}).to_list(1000)
    return bookings

@api_router.put("/bookings/stay/{booking_id}/status")
async def update_stay_booking_status(booking_id: str, status: str, admin: dict = Depends(get_current_admin)):
    result = await db.stay_bookings.update_one(
        {"id": booking_id},
        {"$set": {"status": status}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Booking not found")
    return {"message": "Status updated"}

# Payment Routes (Razorpay)
@api_router.post("/payment/create-order")
async def create_payment_order(order: PaymentOrder):
    try:
        # For testing without real Razorpay keys, return mock order
        if os.getenv("RAZORPAY_KEY_ID", "rzp_test_placeholder") == "rzp_test_placeholder":
            mock_order = {
                "id": f"order_{uuid.uuid4().hex[:14]}",
                "amount": order.amount,
                "currency": order.currency,
                "receipt": order.receipt,
                "status": "created"
            }
            return mock_order
        
        razor_order = razorpay_client.order.create({
            "amount": order.amount,
            "currency": order.currency,
            "receipt": order.receipt,
            "payment_capture": 1
        })
        return razor_order
    except Exception as e:
        logging.error(f"Payment order creation error: {e}")
        # Return mock order even on error for testing
        return {
            "id": f"order_{uuid.uuid4().hex[:14]}",
            "amount": order.amount,
            "currency": order.currency,
            "receipt": order.receipt,
            "status": "created"
        }

@api_router.post("/payment/verify")
async def verify_payment(payment_id: str, order_id: str, signature: str):
    try:
        # Mock verification for testing
        if os.getenv("RAZORPAY_KEY_SECRET") == "secret_placeholder":
            return {"verified": True, "message": "Payment verified (test mode)"}
        
        params_dict = {
            "razorpay_order_id": order_id,
            "razorpay_payment_id": payment_id,
            "razorpay_signature": signature
        }
        razorpay_client.utility.verify_payment_signature(params_dict)
        return {"verified": True, "message": "Payment verified"}
    except Exception as e:
        raise HTTPException(status_code=400, detail="Payment verification failed")

# Admin Auth Routes
@api_router.post("/admin/register")
async def register_admin(admin_data: AdminCreate):
    existing = await db.admins.find_one({"email": admin_data.email}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Admin already exists")
    
    password_hash = pwd_context.hash(admin_data.password)
    admin = AdminUser(email=admin_data.email, password_hash=password_hash)
    await db.admins.insert_one(admin.model_dump())
    
    token = create_access_token({"sub": admin.id, "email": admin.email})
    return {"token": token, "email": admin.email}

@api_router.post("/admin/login")
async def login_admin(credentials: AdminLogin):
    admin = await db.admins.find_one({"email": credentials.email}, {"_id": 0})
    if not admin or not pwd_context.verify(credentials.password, admin["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token({"sub": admin["id"], "email": admin["email"]})
    return {"token": token, "email": admin["email"]}

@api_router.get("/admin/me")
async def get_current_admin_info(admin: dict = Depends(get_current_admin)):
    return {"email": admin["email"], "id": admin["id"]}

# Blocked Dates
@api_router.post("/blocked-dates", response_model=BlockedDate)
async def create_blocked_date(blocked: BlockedDateCreate, admin: dict = Depends(get_current_admin)):
    new_blocked = BlockedDate(**blocked.model_dump())
    await db.blocked_dates.insert_one(new_blocked.model_dump())
    return new_blocked

@api_router.get("/blocked-dates", response_model=List[BlockedDate])
async def get_blocked_dates(location: Optional[str] = None):
    query = {} if not location else {"location": location}
    blocked = await db.blocked_dates.find(query, {"_id": 0}).to_list(1000)
    return blocked

@api_router.delete("/blocked-dates/{blocked_id}")
async def delete_blocked_date(blocked_id: str, admin: dict = Depends(get_current_admin)):
    result = await db.blocked_dates.delete_one({"id": blocked_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Blocked date not found")
    return {"message": "Blocked date removed"}

# Instagram Mock Feed
@api_router.get("/instagram/feed")
async def get_instagram_feed():
    # Mock Instagram feed data
    return {
        "posts": [
            {
                "id": "1",
                "image_url": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400",
                "caption": "Evening vibes at JAGA ✨",
                "likes": 234,
                "timestamp": "2024-01-15"
            },
            {
                "id": "2",
                "image_url": "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400",
                "caption": "Cocktails under the stars 🍹",
                "likes": 189,
                "timestamp": "2024-01-14"
            },
            {
                "id": "3",
                "image_url": "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400",
                "caption": "Rooftop nights 🌙",
                "likes": 312,
                "timestamp": "2024-01-13"
            },
            {
                "id": "4",
                "image_url": "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400",
                "caption": "Stay with us this weekend 🏨",
                "likes": 156,
                "timestamp": "2024-01-12"
            }
        ]
    }

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()