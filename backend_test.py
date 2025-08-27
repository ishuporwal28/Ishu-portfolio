#!/usr/bin/env python3
"""
Backend API Testing for Ishu's Portfolio Website
Tests contact form endpoints and existing API functionality
"""

import requests
import json
import time
from datetime import datetime

# Configuration
BASE_URL = "https://dev-showcase-343.preview.emergentagent.com/api"
HEADERS = {"Content-Type": "application/json"}

class BackendTester:
    def __init__(self):
        self.test_results = []
        self.failed_tests = []
        
    def log_test(self, test_name, success, message, response_data=None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "timestamp": datetime.now().isoformat(),
            "response_data": response_data
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name}")
        print(f"   Message: {message}")
        if response_data:
            print(f"   Response: {response_data}")
        print()
        
        if not success:
            self.failed_tests.append(test_name)
    
    def test_hello_world_endpoint(self):
        """Test GET /api/ endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("message") == "Hello World":
                    self.log_test("GET /api/ - Hello World", True, "Endpoint working correctly", data)
                else:
                    self.log_test("GET /api/ - Hello World", False, f"Unexpected response: {data}", data)
            else:
                self.log_test("GET /api/ - Hello World", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("GET /api/ - Hello World", False, f"Request failed: {str(e)}")
    
    def test_status_endpoints(self):
        """Test POST and GET /api/status endpoints"""
        # Test POST /api/status
        try:
            test_data = {"client_name": "Backend Test Client"}
            response = requests.post(f"{BASE_URL}/status", json=test_data, headers=HEADERS, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if "id" in data and "client_name" in data and "timestamp" in data:
                    self.log_test("POST /api/status", True, "Status creation successful", data)
                    status_id = data["id"]
                else:
                    self.log_test("POST /api/status", False, f"Missing required fields in response: {data}", data)
            else:
                self.log_test("POST /api/status", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("POST /api/status", False, f"Request failed: {str(e)}")
        
        # Test GET /api/status
        try:
            response = requests.get(f"{BASE_URL}/status", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test("GET /api/status", True, f"Retrieved {len(data)} status records", {"count": len(data)})
                else:
                    self.log_test("GET /api/status", False, f"Expected list, got: {type(data)}", data)
            else:
                self.log_test("GET /api/status", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("GET /api/status", False, f"Request failed: {str(e)}")
    
    def test_contact_form_valid_submission(self):
        """Test POST /api/contact with valid data"""
        test_data = {
            "name": "John Doe",
            "email": "john@example.com",
            "subject": "Business Inquiry",
            "message": "Hi Ishu, I'd like to discuss potential opportunities for collaboration on some exciting projects."
        }
        
        try:
            response = requests.post(f"{BASE_URL}/contact", json=test_data, headers=HEADERS, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "id" in data and "message" in data:
                    self.log_test("POST /api/contact - Valid Submission", True, "Contact form submission successful", data)
                    return data.get("id")
                else:
                    self.log_test("POST /api/contact - Valid Submission", False, f"Invalid response structure: {data}", data)
            else:
                self.log_test("POST /api/contact - Valid Submission", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("POST /api/contact - Valid Submission", False, f"Request failed: {str(e)}")
        
        return None
    
    def test_contact_form_invalid_email(self):
        """Test POST /api/contact with invalid email"""
        test_data = {
            "name": "Test User",
            "email": "invalid-email",
            "subject": "Test Subject",
            "message": "This is a test message with invalid email format."
        }
        
        try:
            response = requests.post(f"{BASE_URL}/contact", json=test_data, headers=HEADERS, timeout=10)
            
            if response.status_code == 422:  # Validation error expected
                self.log_test("POST /api/contact - Invalid Email", True, "Correctly rejected invalid email format", {"status": response.status_code})
            elif response.status_code == 400:
                self.log_test("POST /api/contact - Invalid Email", True, "Correctly rejected invalid email format", {"status": response.status_code})
            else:
                self.log_test("POST /api/contact - Invalid Email", False, f"Expected validation error, got HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("POST /api/contact - Invalid Email", False, f"Request failed: {str(e)}")
    
    def test_contact_form_missing_fields(self):
        """Test POST /api/contact with missing required fields"""
        test_data = {
            "name": "",
            "email": "test@test.com",
            "subject": "",
            "message": ""
        }
        
        try:
            response = requests.post(f"{BASE_URL}/contact", json=test_data, headers=HEADERS, timeout=10)
            
            if response.status_code == 422:  # Validation error expected
                self.log_test("POST /api/contact - Missing Fields", True, "Correctly rejected empty required fields", {"status": response.status_code})
            elif response.status_code == 400:
                self.log_test("POST /api/contact - Missing Fields", True, "Correctly rejected empty required fields", {"status": response.status_code})
            else:
                self.log_test("POST /api/contact - Missing Fields", False, f"Expected validation error, got HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("POST /api/contact - Missing Fields", False, f"Request failed: {str(e)}")
    
    def test_contact_form_field_length_validation(self):
        """Test POST /api/contact with field length validation"""
        # Test name too short
        test_data = {
            "name": "A",  # Too short (min 2)
            "email": "test@example.com",
            "subject": "Valid Subject Here",
            "message": "This is a valid message that meets the minimum length requirements."
        }
        
        try:
            response = requests.post(f"{BASE_URL}/contact", json=test_data, headers=HEADERS, timeout=10)
            
            if response.status_code == 422:
                self.log_test("POST /api/contact - Name Too Short", True, "Correctly rejected short name", {"status": response.status_code})
            elif response.status_code == 400:
                self.log_test("POST /api/contact - Name Too Short", True, "Correctly rejected short name", {"status": response.status_code})
            else:
                self.log_test("POST /api/contact - Name Too Short", False, f"Expected validation error, got HTTP {response.status_code}")
        except Exception as e:
            self.log_test("POST /api/contact - Name Too Short", False, f"Request failed: {str(e)}")
        
        # Test subject too short
        test_data = {
            "name": "Valid Name",
            "email": "test@example.com",
            "subject": "Hi",  # Too short (min 5)
            "message": "This is a valid message that meets the minimum length requirements."
        }
        
        try:
            response = requests.post(f"{BASE_URL}/contact", json=test_data, headers=HEADERS, timeout=10)
            
            if response.status_code == 422:
                self.log_test("POST /api/contact - Subject Too Short", True, "Correctly rejected short subject", {"status": response.status_code})
            elif response.status_code == 400:
                self.log_test("POST /api/contact - Subject Too Short", True, "Correctly rejected short subject", {"status": response.status_code})
            else:
                self.log_test("POST /api/contact - Subject Too Short", False, f"Expected validation error, got HTTP {response.status_code}")
        except Exception as e:
            self.log_test("POST /api/contact - Subject Too Short", False, f"Request failed: {str(e)}")
        
        # Test message too short
        test_data = {
            "name": "Valid Name",
            "email": "test@example.com",
            "subject": "Valid Subject",
            "message": "Short"  # Too short (min 10)
        }
        
        try:
            response = requests.post(f"{BASE_URL}/contact", json=test_data, headers=HEADERS, timeout=10)
            
            if response.status_code == 422:
                self.log_test("POST /api/contact - Message Too Short", True, "Correctly rejected short message", {"status": response.status_code})
            elif response.status_code == 400:
                self.log_test("POST /api/contact - Message Too Short", True, "Correctly rejected short message", {"status": response.status_code})
            else:
                self.log_test("POST /api/contact - Message Too Short", False, f"Expected validation error, got HTTP {response.status_code}")
        except Exception as e:
            self.log_test("POST /api/contact - Message Too Short", False, f"Request failed: {str(e)}")
    
    def test_contact_form_get_submissions(self):
        """Test GET /api/contact endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/contact", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test("GET /api/contact", True, f"Retrieved {len(data)} contact submissions", {"count": len(data)})
                    
                    # Check if submissions are sorted by timestamp (newest first)
                    if len(data) > 1:
                        timestamps = [item.get("timestamp") for item in data if "timestamp" in item]
                        if len(timestamps) > 1:
                            # Check if sorted in descending order (newest first)
                            is_sorted = all(timestamps[i] >= timestamps[i+1] for i in range(len(timestamps)-1))
                            if is_sorted:
                                self.log_test("GET /api/contact - Sorting", True, "Submissions correctly sorted by timestamp (newest first)")
                            else:
                                self.log_test("GET /api/contact - Sorting", False, "Submissions not properly sorted by timestamp")
                else:
                    self.log_test("GET /api/contact", False, f"Expected list, got: {type(data)}", data)
            else:
                self.log_test("GET /api/contact", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("GET /api/contact", False, f"Request failed: {str(e)}")
    
    def test_additional_valid_submissions(self):
        """Test additional valid contact form submissions"""
        test_cases = [
            {
                "name": "Sarah Johnson",
                "email": "sarah.johnson@techcorp.com",
                "subject": "Portfolio Review and Potential Collaboration",
                "message": "Hello Ishu, I came across your portfolio and I'm impressed with your work. I'd love to discuss potential collaboration opportunities for our upcoming projects."
            },
            {
                "name": "Michael Chen",
                "email": "m.chen@startup.io",
                "subject": "Freelance Development Opportunity",
                "message": "Hi there! We're a growing startup looking for talented developers. Your portfolio caught our attention and we'd like to explore working together on some exciting projects."
            }
        ]
        
        for i, test_data in enumerate(test_cases, 1):
            try:
                response = requests.post(f"{BASE_URL}/contact", json=test_data, headers=HEADERS, timeout=10)
                
                if response.status_code == 200:
                    data = response.json()
                    if data.get("success") and "id" in data:
                        self.log_test(f"POST /api/contact - Valid Submission {i}", True, f"Contact form submission successful for {test_data['name']}", {"id": data.get("id")})
                    else:
                        self.log_test(f"POST /api/contact - Valid Submission {i}", False, f"Invalid response structure: {data}", data)
                else:
                    self.log_test(f"POST /api/contact - Valid Submission {i}", False, f"HTTP {response.status_code}: {response.text}")
                    
            except Exception as e:
                self.log_test(f"POST /api/contact - Valid Submission {i}", False, f"Request failed: {str(e)}")
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("=" * 80)
        print("BACKEND API TESTING - ISHU'S PORTFOLIO WEBSITE")
        print("=" * 80)
        print()
        
        # Test existing endpoints
        print("Testing Existing Endpoints:")
        print("-" * 40)
        self.test_hello_world_endpoint()
        self.test_status_endpoints()
        
        print("\nTesting Contact Form Endpoints:")
        print("-" * 40)
        
        # Test contact form with valid data
        self.test_contact_form_valid_submission()
        
        # Test validation scenarios
        self.test_contact_form_invalid_email()
        self.test_contact_form_missing_fields()
        self.test_contact_form_field_length_validation()
        
        # Test additional valid submissions
        self.test_additional_valid_submissions()
        
        # Test GET endpoint
        self.test_contact_form_get_submissions()
        
        # Print summary
        print("\n" + "=" * 80)
        print("TEST SUMMARY")
        print("=" * 80)
        
        total_tests = len(self.test_results)
        passed_tests = total_tests - len(self.failed_tests)
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests}")
        print(f"Failed: {len(self.failed_tests)}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if self.failed_tests:
            print(f"\nFailed Tests:")
            for test in self.failed_tests:
                print(f"  - {test}")
        
        print("\n" + "=" * 80)
        
        return len(self.failed_tests) == 0

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    
    if success:
        print("🎉 All tests passed! Backend is ready for frontend integration.")
    else:
        print("⚠️  Some tests failed. Please review the issues above.")