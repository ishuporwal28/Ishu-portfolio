# Frontend-Backend Integration Contracts

## Current Frontend State
- **Contact Form**: Fully functional frontend with form validation
- **Mock Data**: Currently using browser state management (no persistence)
- **User Experience**: Form submission shows browser alert
- **All Other Sections**: Static content (Hero, About, Education, Skills, Experience, Projects)

## Backend Implementation Requirements

### 1. Contact Form API Endpoint
**Endpoint**: `POST /api/contact`

**Request Body**:
```json
{
  "name": "string (required)",
  "email": "string (required, email format)", 
  "subject": "string (required)",
  "message": "string (required)"
}
```

**Response Success (200)**:
```json
{
  "success": true,
  "message": "Thank you! Your message has been received successfully.",
  "id": "contact_submission_id"
}
```

**Response Error (400)**:
```json
{
  "success": false,
  "message": "Validation error message",
  "errors": ["field-specific errors"]
}
```

### 2. MongoDB Schema
**Collection**: `contact_submissions`

**Document Structure**:
```json
{
  "_id": "ObjectId",
  "name": "string",
  "email": "string", 
  "subject": "string",
  "message": "string",
  "timestamp": "Date (auto-generated)",
  "status": "string (default: 'new')",
  "ip_address": "string (optional)"
}
```

### 3. Frontend Integration Points
**File**: `/app/frontend/src/components/Contact.jsx`
- **Current**: `handleSubmit()` function shows browser alert
- **Update**: Replace alert with API call to `/api/contact`
- **Add**: Loading states, success/error toasts using existing toast system
- **Add**: Form reset after successful submission

### 4. Required Backend Features
1. **Input Validation**: Email format, required fields, message length limits
2. **Rate Limiting**: Prevent spam (max 5 submissions per IP per hour)
3. **Data Storage**: Save all submissions to MongoDB
4. **Error Handling**: Proper HTTP status codes and user-friendly messages
5. **CORS**: Already configured for frontend communication

### 5. Integration Steps
1. Create Contact model and API endpoint in backend
2. Update frontend Contact component to use real API
3. Add toast notifications for success/error states
4. Test form submission and data persistence
5. Implement basic admin view (optional - for viewing submissions)

### 6. No Changes Needed
- **Static Sections**: Hero, About, Education, Skills, Experience, Projects (all static content)
- **WhatsApp Plugin**: Direct WhatsApp integration (no backend needed)
- **Navigation**: Client-side routing only
- **Styling**: All CSS and responsive design complete

### 7. Future Enhancements (Optional)
- Email notifications when new contact form submitted
- Admin dashboard to view/manage contact submissions  
- Contact form analytics
- Auto-responder email to form submitters

## Files to Modify
- **Backend**: `/app/backend/server.py` - Add contact endpoint
- **Frontend**: `/app/frontend/src/components/Contact.jsx` - Integrate API call
- **Dependencies**: No new packages needed (axios already available)

## Testing Requirements
- Form validation (empty fields, invalid email)
- Successful form submission
- Error handling for network issues
- Data persistence verification in MongoDB
- Toast notifications display correctly

This implementation will transform the contact form from a demo to a fully functional business tool for capturing leads and inquiries.