# Simple Shopping Cart

A minimal full-stack e-commerce application built with React (frontend) and Node.js + Express (backend).

## Features

### Core Features ✅
- **Backend API:**
  - `/api/products` - Returns hardcoded product data (8 products)
  - `/api/checkout` - Processes orders and logs to console
  - CORS enabled for frontend communication

- **Frontend:**
  - Product grid display with images, names, and prices
  - Add to cart functionality
  - Shopping cart modal with item management
  - Quantity controls (increase/decrease/remove)
  - Checkout functionality
  - Responsive design

### Bonus Features ✨
- **Cart Persistence:** Cart contents saved to localStorage
- **Quantity Management:** Users can adjust item quantities in cart
- **Backend Tests:** Jest test suite for `/api/products` endpoint
- **Modern UI:** Clean, responsive design with hover effects
- **Error Handling:** Graceful error handling for API calls and image loading

## Project Structure

```
SimpleShoppingCartProject/
├── backend/
│   ├── server.js              # Express server with API endpoints
│   ├── package.json           # Backend dependencies
│   ├── jest.config.js         # Jest configuration
│   └── tests/
│       └── products.test.js    # Backend tests
├── frontend/
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── src/
│   │   ├── App.js             # Main React component
│   │   ├── App.css            # App styles
│   │   ├── index.js           # React entry point
│   │   ├── index.css          # Global styles
│   │   └── components/
│   │       ├── ProductGrid.js # Product display component
│   │       └── CartModal.js   # Shopping cart modal
│   └── package.json           # Frontend dependencies
├── package.json               # Root package.json with scripts
└── README.md                  # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

2. **Start the development servers:**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend development server (port 3000) concurrently.

### Alternative Setup (Manual)

If you prefer to run servers separately:

1. **Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Frontend (in a new terminal):**
   ```bash
   cd frontend
   npm install
   npm start
   ```

### Running Tests

To run the backend tests:

```bash
cd backend
npm test
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Browse the product grid
3. Click "Add to Cart" on any product
4. Click the cart button in the header to view your cart
5. Adjust quantities or remove items
6. Click "Checkout" to place an order
7. Check the backend console to see the order details

## API Endpoints

### GET /api/products
Returns an array of products with the following structure:
```json
[
  {
    "id": 1,
    "name": "Wireless Bluetooth Headphones",
    "price": 99.99,
    "imageUrl": "https://images.unsplash.com/..."
  }
]
```

### POST /api/checkout
Accepts order data and processes the checkout:
```json
{
  "items": [
    {
      "id": 1,
      "quantity": 2
    }
  ]
}
```

Returns:
```json
{
  "success": true,
  "message": "Order placed successfully!",
  "orderId": 1234567890,
  "total": 199.98
}
```

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Jest** - Testing framework
- **Supertest** - HTTP assertion library

### Frontend
- **React** - UI library
- **CSS3** - Styling with modern features
- **Fetch API** - HTTP requests
- **localStorage** - Client-side storage

## Development Notes

- The backend uses hardcoded product data (no database required)
- Cart state is persisted in localStorage
- Images are loaded from Unsplash with fallback placeholders
- The app is fully responsive and works on mobile devices
- All API calls include proper error handling

## Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- User authentication
- Payment processing
- Order history
- Product search and filtering
- Admin panel for product management
