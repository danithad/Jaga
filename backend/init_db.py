"""
Initialize database with default admin and sample data
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def init_db():
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    # Check if admin already exists
    existing_admin = await db.admins.find_one({"email": "admin@jaga.blr"})
    
    if not existing_admin:
        # Create default admin
        admin_password_hash = pwd_context.hash("admin123")
        admin_data = {
            "id": "admin-1",
            "email": "admin@jaga.blr",
            "password_hash": admin_password_hash,
            "created_at": "2024-01-01T00:00:00"
        }
        await db.admins.insert_one(admin_data)
        print("✅ Default admin created: admin@jaga.blr / admin123")
    else:
        print("ℹ️  Admin already exists")
    
    # Check if menu items exist
    existing_menu = await db.menu_items.count_documents({})
    
    if existing_menu == 0:
        # Create sample menu items
        menu_items = [
            {
                "id": "menu-1",
                "name": "Chicken Wings",
                "description": "Spicy buffalo wings with blue cheese dip",
                "price": 450,
                "category": "Starters",
                "available": True
            },
            {
                "id": "menu-2",
                "name": "Nachos Supreme",
                "description": "Loaded nachos with cheese, jalapeños & salsa",
                "price": 380,
                "category": "Starters",
                "available": True
            },
            {
                "id": "menu-3",
                "name": "Grilled Chicken",
                "description": "Herb-marinated grilled chicken with vegetables",
                "price": 650,
                "category": "Mains",
                "available": True
            },
            {
                "id": "menu-4",
                "name": "Pasta Alfredo",
                "description": "Creamy alfredo pasta with mushrooms",
                "price": 550,
                "category": "Mains",
                "available": True
            },
            {
                "id": "menu-5",
                "name": "Old Fashioned",
                "description": "Classic whiskey cocktail with bitters",
                "price": 550,
                "category": "Signature Cocktails",
                "available": True
            },
            {
                "id": "menu-6",
                "name": "Bangalore Mule",
                "description": "Our signature twist on Moscow Mule",
                "price": 500,
                "category": "Signature Cocktails",
                "available": True
            },
            {
                "id": "menu-7",
                "name": "IPA Draft",
                "description": "Local craft IPA on tap",
                "price": 400,
                "category": "Craft Beer",
                "available": True
            },
            {
                "id": "menu-8",
                "name": "Virgin Mojito",
                "description": "Fresh mint and lime mocktail",
                "price": 280,
                "category": "Mocktails",
                "available": True
            },
            {
                "id": "menu-9",
                "name": "Chef's Biryani",
                "description": "Aromatic chicken biryani with raita",
                "price": 750,
                "category": "Chef Specials",
                "available": True
            },
        ]
        
        await db.menu_items.insert_many(menu_items)
        print(f"✅ Created {len(menu_items)} sample menu items")
    else:
        print(f"ℹ️  Menu already has {existing_menu} items")
    
    client.close()
    print("\n🎉 Database initialization complete!")

if __name__ == "__main__":
    asyncio.run(init_db())
