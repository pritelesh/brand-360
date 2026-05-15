# Brand 360 API Documentation

Base URL: `/api`

## Authentication
Most endpoints require authentication via JWT token in cookies or Authorization header.

---

## Contact Module (`/api/contact`)

**No authentication required**

### Create Contact
- **Method:** POST
- **URL:** `/api/contact`
- **Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "companyName": "Example Inc.",
  "phoneNumber": "+1-555-0100",
  "service": "SEO",
  "monthlyBudget": "$2,000 - $5,000",
  "message": "We'd like a proposal."
}
```
- **Response:** 200 OK
```json
{
  "success": true,
  "message": "Contact created successfully",
  "data": {
    "_id": "67140f...",
    "id": "67140f...",
    "fullName": "John Doe",
    "email": "john@example.com",
    "companyName": "Example Inc.",
    "phoneNumber": "+1-555-0100",
    "service": "SEO",
    "monthlyBudget": "$2,000 - $5,000",
    "message": "We'd like a proposal.",
    "createdAt": "2025-10-28T00:00:00.000Z",
    "updatedAt": "2025-10-28T00:00:00.000Z"
  }
}
```

### Get All Contacts
- **Method:** GET
- **URL:** `/api/contact`
- **Query Parameters:** `page`, `limit`, field filters
- **Response:** 200 OK
```json
{
  "success": true,
  "message": "Contacts fetched successfully",
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 42
  }
}
```

### Get Contact by ID
- **Method:** GET
- **URL:** `/api/contact/:id`
- **Response:** 200 OK

### Delete Contact
- **Method:** DELETE
- **URL:** `/api/contact/:id`
- **Response:** 200 OK

---

## Category Module (`/api/category`)

**No authentication required**

### Create Category
- **Method:** POST
- **URL:** `/api/category`
- **Body:**
```json
{
  "name": "Technology"
}
```
- **Response:** 200 OK
```json
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "_id": "67140f...",
    "id": "67140f...",
    "name": "Technology",
    "slug": "technology",
    "createdAt": "2025-10-28T00:00:00.000Z",
    "updatedAt": "2025-10-28T00:00:00.000Z"
  }
}
```

### Get All Categories
- **Method:** GET
- **URL:** `/api/category`
- **Query Parameters:** `page`, `limit`, field filters
- **Response:** 200 OK
```json
{
  "success": true,
  "message": "Categories fetched successfully",
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 5
  }
}
```

### Get Category by ID
- **Method:** GET
- **URL:** `/api/category/:id`
- **Response:** 200 OK

### Update Category
- **Method:** PATCH
- **URL:** `/api/category/:id`
- **Body:**
```json
{
  "name": "Updated Technology"
}
```
- **Response:** 200 OK

### Delete Category
- **Method:** DELETE
- **URL:** `/api/category/:id`
- **Response:** 200 OK

---

## Blogs Module (`/api/blogs`)

**Authentication required for most operations**

### Create Blog
- **Method:** POST
- **URL:** `/api/blogs`
- **Auth:** Admin required
- **Content-Type:** multipart/form-data
- **Body:**
  - `banner` (file): Banner image
  - `data` (JSON string):
```json
{
  "title": "How to Build APIs",
  "category": "67140f...",
  "content": "Full blog content here...",
  "readMinutes": 5,
  "tags": ["API", "Development"],
  "faqs": [
    {
      "question": "What is an API?",
      "answer": "Application Programming Interface"
    }
  ]
}
```
- **Response:** 200 OK
```json
{
  "success": true,
  "message": "Blog created successfully",
  "data": {
    "_id": "67140f...",
    "id": "67140f...",
    "title": "How to Build APIs",
    "category": "67140f...",
    "slug": "how-to-build-apis",
    "author": "67140f...",
    "content": "Full blog content here...",
    "readMinutes": 5,
    "tags": ["API", "Development"],
    "faqs": [...],
    "banner": "blogs/banner.jpg",
    "createdAt": "2025-10-28T00:00:00.000Z",
    "updatedAt": "2025-10-28T00:00:00.000Z"
  }
}
```

### Get All Blogs
- **Method:** GET
- **URL:** `/api/blogs`
- **Query Parameters:** `page`, `limit`, `search`, field filters
- **Response:** 200 OK
```json
{
  "success": true,
  "message": "Blogs fetched successfully",
  "data": [
    {
      "_id": "67140f...",
      "title": "How to Build APIs",
      "category": {
        "_id": "67140f...",
        "name": "Technology",
        "slug": "technology"
      },
      "author": {
        "_id": "67140f...",
        "name": "Admin",
        "email": "admin@brand-360.com"
      },
      "comments": [...],
      "slug": "how-to-build-apis",
      "readMinutes": 5,
      "banner": "blogs/banner.jpg",
      "createdAt": "2025-10-28T00:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 25
  }
}
```

### Get Blog by ID
- **Method:** GET
- **URL:** `/api/blogs/:id`
- **Response:** 200 OK

### Get Blog by Slug
- **Method:** GET
- **URL:** `/api/blogs/slug/:slug`
- **Response:** 200 OK
```json
{
  "success": true,
  "message": "Blog fetched successfully",
  "data": {
    "_id": "67140f...",
    "id": "67140f...",
    "title": "How to Build APIs",
    "slug": "how-to-build-apis",
    "category": "67140f...",
    "author": "67140f...",
    "content": "Full blog content here...",
    "readMinutes": 5,
    "createdAt": "2025-10-28T00:00:00.000Z"
  }
}
```

### Update Blog
- **Method:** PATCH
- **URL:** `/api/blogs/:id`
- **Content-Type:** multipart/form-data
- **Body:** Same as create (optional banner file + data JSON)

### Delete Blog (Soft Delete)
- **Method:** DELETE
- **URL:** `/api/blogs/:id`
- **Response:** 200 OK

### Get Deleted Blogs
- **Method:** GET
- **URL:** `/api/blogs/deleted-items`
- **Auth:** Admin required
- **Response:** 200 OK

### Restore Blog from Trash
- **Method:** PATCH
- **URL:** `/api/blogs/restore/:id`
- **Auth:** Admin required
- **Response:** 200 OK

### Permanently Delete Blog
- **Method:** DELETE
- **URL:** `/api/blogs/delete/:id`
- **Auth:** Admin required
- **Response:** 200 OK

### Bulk Operations
- **Restore Multiple:** PATCH `/api/blogs/restore` (body: array of IDs)
- **Delete Multiple:** DELETE `/api/blogs/delete` (body: array of IDs)

---

## Blog Comments (`/api/blogs/comments`)

### Create Comment
- **Method:** POST
- **URL:** `/api/blogs/comments`
- **Auth:** User/Admin required
- **Body:**
```json
{
  "blogId": "67140f...",
  "content": "Great article!"
}
```
- **Response:** 200 OK

### Get Comments
- **Method:** GET
- **URL:** `/api/blogs/comments`
- **Query:** `blogId` parameter
- **Response:** 200 OK

### Delete Comment
- **Method:** DELETE
- **URL:** `/api/blogs/comments/:id`
- **Response:** 200 OK

---

## Blog Comment Replies (`/api/blogs/replies`)

### Create Reply
- **Method:** POST
- **URL:** `/api/blogs/replies`
- **Auth:** User/Admin required
- **Body:**
```json
{
  "commentId": "67140f...",
  "content": "Thanks for the comment!"
}
```
- **Response:** 200 OK

### Get Replies
- **Method:** GET
- **URL:** `/api/blogs/replies`
- **Query:** `commentId` parameter
- **Response:** 200 OK

### Delete Reply
- **Method:** DELETE
- **URL:** `/api/blogs/replies/:id`
- **Response:** 200 OK

---

## Authentication (`/api/auth`)

### Admin Login
- **Method:** POST
- **URL:** `/api/auth/admin/login`
- **Body:**
```json
{
  "email": "admin@brand-360.com",
  "password": "Brand360@12345"
}
```
- **Response:** 200 OK
```json
{
  "success": true,
  "message": "Admin Login Success",
  "data": {
    "user": {
      "_id": "67140f...",
      "name": "Admin",
      "email": "admin@brand-360.com",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Regular Login
- **Method:** POST
- **URL:** `/api/auth/login`
- **Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Logout
- **Method:** POST
- **URL:** `/api/auth/logout`
- **Response:** 200 OK

---

## Error Responses

All endpoints return consistent error format:

```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "statusCode": 400,
    "message": "Detailed error message",
    "stack": "Error stack trace (development only)"
  }
}
```

**Common Status Codes:**
- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (duplicate)
- `500` - Internal Server Error

---

## Pagination

Most list endpoints support pagination:

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)

**Response Meta:**
```json
{
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100
  }
}
```

---

## File Uploads

Blog banner uploads use `multipart/form-data`:

**Fields:**
- `banner` (file): Image file
- `data` (string): JSON string containing other blog data

**Supported formats:** JPG, PNG, GIF, WebP
**Max file size:** Configured in multer settings
