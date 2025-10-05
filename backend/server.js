const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Hardcoded product data
const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 99.99,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Smart Watch Series 5",
    price: 299.99,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Mechanical Gaming Keyboard",
    price: 149.99,
    imageUrl: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Wireless Gaming Mouse",
    price: 79.99,
    imageUrl:"https://m.media-amazon.com/images/I/31RYQTatwkL._AC._SR180,230.jpg"
  },
  {
    id: 5,
    name: "USB-C Hub with 7 Ports",
    price: 49.99,
    imageUrl: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop"
  },
  {
    id: 6,
    name: "Portable Bluetooth Speaker",
    price: 89.99,
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop"
  },
  {
    id: 7,
    name: "Ergonomic Office Chair",
    price: 199.99,
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop"
  },
  {
    id: 8,
    name: "4K Webcam with Microphone",
    price: 129.99,
    imageUrl: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop"
  },
  {
      id: 9,
      name: "Smart Phone",
    price: 12.00,
    imageUrl:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ5V1PgZzAS4Qa53NLT3YEMqb-Lwxg0_hzf80AAk6y6sFpZfHSigVTp5HKhNDkhez0q6Gi4T1oFnA_fKYXlDqvOVmRbVL91ziUiDueZhimJGc9BL4EZuZ9OZvY"

  }
];

// Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/checkout', (req, res) => {
  const { items } = req.body;
  
  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ error: 'Invalid request. Items array is required.' });
  }

  console.log('=== NEW ORDER ===');
  console.log('Order Time:', new Date().toISOString());
  console.log('Items:', items);
  
  let total = 0;
  items.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (product) {
      total += product.price * item.quantity;
    }
  });
  
  console.log('Total Amount: $' + total.toFixed(2));
  console.log('================');

  res.json({ 
    success: true, 
    message: 'Order placed successfully!',
    orderId: Date.now(),
    total: total
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
module.exports = app; // <-- add this line
