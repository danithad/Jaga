import requests
import sys
import json
from datetime import datetime, timedelta

class JagaAPITester:
    def __init__(self, base_url="https://jaga-nostalgia.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.admin_token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test results"""
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        })
        status = "✅ PASSED" if success else "❌ FAILED"
        print(f"{status} - {name}: {details}")

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        if self.admin_token:
            headers['Authorization'] = f'Bearer {self.admin_token}'

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                self.log_test(name, True, f"Status {response.status_code}")
                try:
                    return True, response.json() if response.content else {}
                except:
                    return True, {}
            else:
                self.log_test(name, False, f"Expected {expected_status}, got {response.status_code}")
                return False, {}

        except Exception as e:
            self.log_test(name, False, f"Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_admin_login(self):
        """Test admin login with default credentials"""
        login_data = {
            "email": "admin@jaga.blr",
            "password": "admin123"
        }
        success, response = self.run_test("Admin Login", "POST", "admin/login", 200, login_data)
        if success and 'token' in response:
            self.admin_token = response['token']
            print(f"   Admin token obtained: {self.admin_token[:20]}...")
            return True
        return False

    def test_menu_endpoints(self):
        """Test menu-related endpoints"""
        results = []
        
        # Get menu (should work without auth)
        success, menu_data = self.run_test("Get Menu", "GET", "menu", 200)
        results.append(success)
        
        if success:
            print(f"   Found {len(menu_data)} menu items")
            # Test category filtering
            if menu_data:
                categories = set(item.get('category', '') for item in menu_data)
                print(f"   Categories: {list(categories)}")
        
        return all(results)

    def test_table_reservations(self):
        """Test table reservation endpoints"""
        results = []
        
        # Create table reservation
        reservation_data = {
            "name": "Test Customer",
            "email": "test@example.com",
            "phone": "+91 9876543210",
            "date": "2024-12-25",
            "time": "19:30",
            "guests": 4,
            "location": "Indoor",
            "special_requests": "Birthday celebration"
        }
        
        success, response = self.run_test("Create Table Reservation", "POST", "reservations/table", 200, reservation_data)
        results.append(success)
        reservation_id = response.get('id') if success else None
        
        if self.admin_token:
            # Get reservations (admin only)
            success, _ = self.run_test("Get Table Reservations", "GET", "reservations/table", 200)
            results.append(success)
            
            # Update reservation status (admin only)
            if reservation_id:
                success, _ = self.run_test("Update Reservation Status", "PUT", f"reservations/table/{reservation_id}/status?status=confirmed", 200)
                results.append(success)
        
        return all(results)

    def test_party_hall_bookings(self):
        """Test party hall booking endpoints"""
        results = []
        
        # Create party hall booking
        booking_data = {
            "name": "Event Organizer",
            "email": "event@example.com",
            "phone": "+91 9876543210",
            "event_type": "Corporate",
            "date": "2024-12-30",
            "time": "18:00",
            "guests": 100,
            "catering": True,
            "decor_package": "Luxury",
            "special_requests": "DJ setup required"
        }
        
        success, response = self.run_test("Create Party Hall Booking", "POST", "bookings/party-hall", 200, booking_data)
        results.append(success)
        booking_id = response.get('id') if success else None
        
        if self.admin_token:
            # Get bookings (admin only)
            success, _ = self.run_test("Get Party Hall Bookings", "GET", "bookings/party-hall", 200)
            results.append(success)
            
            # Update booking status (admin only)
            if booking_id:
                success, _ = self.run_test("Update Party Hall Status", "PUT", f"bookings/party-hall/{booking_id}/status?status=confirmed", 200)
                results.append(success)
        
        return all(results)

    def test_stay_bookings(self):
        """Test stay booking endpoints"""
        results = []
        
        # Create stay booking
        booking_data = {
            "name": "Guest User",
            "email": "guest@example.com",
            "phone": "+91 9876543210",
            "room_type": "Premium",
            "check_in": "2024-12-28",
            "check_out": "2024-12-30",
            "guests": 2,
            "total_price": 10000
        }
        
        success, response = self.run_test("Create Stay Booking", "POST", "bookings/stay", 200, booking_data)
        results.append(success)
        booking_id = response.get('id') if success else None
        
        if self.admin_token:
            # Get bookings (admin only)
            success, _ = self.run_test("Get Stay Bookings", "GET", "bookings/stay", 200)
            results.append(success)
            
            # Update booking status (admin only)
            if booking_id:
                success, _ = self.run_test("Update Stay Booking Status", "PUT", f"bookings/stay/{booking_id}/status?status=confirmed", 200)
                results.append(success)
        
        return all(results)

    def test_payment_endpoints(self):
        """Test payment endpoints (mock mode)"""
        results = []
        
        # Create payment order
        order_data = {
            "amount": 50000,  # ₹500 in paise
            "currency": "INR",
            "receipt": f"receipt_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        }
        
        success, response = self.run_test("Create Payment Order", "POST", "payment/create-order", 200, order_data)
        results.append(success)
        
        if success and 'id' in response:
            order_id = response['id']
            print(f"   Mock order ID: {order_id}")
            
            # Verify payment (mock)
            success, _ = self.run_test("Verify Payment", "POST", "payment/verify", 200, {
                "payment_id": "pay_test_123",
                "order_id": order_id,
                "signature": "test_signature"
            })
            results.append(success)
        
        return all(results)

    def test_instagram_feed(self):
        """Test Instagram feed endpoint"""
        success, response = self.run_test("Instagram Feed", "GET", "instagram/feed", 200)
        
        if success:
            posts = response.get('posts', [])
            print(f"   Found {len(posts)} Instagram posts")
            if posts:
                post_keys = posts[0].keys()
                print(f"   Post structure: {list(post_keys)}")
        
        return success

    def test_blocked_dates(self):
        """Test blocked dates endpoints"""
        if not self.admin_token:
            print("⚠️ Skipping blocked dates tests - admin token required")
            return True
            
        results = []
        
        # Get blocked dates (public)
        success, _ = self.run_test("Get Blocked Dates", "GET", "blocked-dates", 200)
        results.append(success)
        
        # Create blocked date (admin only)
        blocked_data = {
            "date": "2024-12-31",
            "location": "Indoor",
            "reason": "New Year maintenance"
        }
        
        success, response = self.run_test("Create Blocked Date", "POST", "blocked-dates", 200, blocked_data)
        results.append(success)
        blocked_id = response.get('id') if success else None
        
        # Delete blocked date (admin only)
        if blocked_id:
            success, _ = self.run_test("Delete Blocked Date", "DELETE", f"blocked-dates/{blocked_id}", 200)
            results.append(success)
        
        return all(results)

    def test_admin_endpoints(self):
        """Test admin-specific endpoints"""
        if not self.admin_token:
            print("⚠️ Skipping admin tests - admin token required")
            return False
            
        # Get current admin info
        success, response = self.run_test("Get Admin Info", "GET", "admin/me", 200)
        
        if success:
            admin_email = response.get('email')
            print(f"   Admin email: {admin_email}")
        
        return success

def main():
    print("🚀 Starting JAGA API Testing...")
    print("="*50)
    
    tester = JagaAPITester()
    
    # Test sequence
    test_functions = [
        ("Root API", tester.test_root_endpoint),
        ("Admin Login", tester.test_admin_login),
        ("Menu Endpoints", tester.test_menu_endpoints),
        ("Table Reservations", tester.test_table_reservations),
        ("Party Hall Bookings", tester.test_party_hall_bookings),
        ("Stay Bookings", tester.test_stay_bookings),
        ("Payment Endpoints", tester.test_payment_endpoints),
        ("Instagram Feed", tester.test_instagram_feed),
        ("Blocked Dates", tester.test_blocked_dates),
        ("Admin Endpoints", tester.test_admin_endpoints),
    ]
    
    print(f"Running {len(test_functions)} test suites...\n")
    
    for test_name, test_func in test_functions:
        print(f"\n📋 {test_name} Tests")
        print("-" * 30)
        try:
            test_func()
        except Exception as e:
            print(f"❌ Test suite failed: {str(e)}")
            tester.log_test(test_name, False, f"Suite error: {str(e)}")
    
    # Summary
    print(f"\n📊 Test Summary")
    print("=" * 50)
    print(f"Total Tests: {tester.tests_run}")
    print(f"Passed: {tester.tests_passed}")
    print(f"Failed: {tester.tests_run - tester.tests_passed}")
    print(f"Success Rate: {(tester.tests_passed/tester.tests_run*100):.1f}%" if tester.tests_run > 0 else "No tests run")
    
    # Save detailed results
    with open('/app/backend_test_results.json', 'w') as f:
        json.dump({
            "summary": {
                "total_tests": tester.tests_run,
                "passed": tester.tests_passed,
                "failed": tester.tests_run - tester.tests_passed,
                "success_rate": f"{(tester.tests_passed/tester.tests_run*100):.1f}%" if tester.tests_run > 0 else "0%"
            },
            "test_results": tester.test_results,
            "timestamp": datetime.now().isoformat()
        }, indent=2)
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())