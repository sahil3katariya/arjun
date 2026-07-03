import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_PRODUCTS } from './src/data/seedProducts.js';
import { Product, Inquiry, GoldRates, CustomOrderRequest } from './src/types.js';

const JWT_SECRET = process.env.JWT_SECRET || 'aurelia_haute_jewellery_secret_key_2026';
const PORT = 3000;

// Setup persistent data directories
const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const CUSTOM_ORDERS_FILE = path.join(DATA_DIR, 'custom_orders.json');
const GOLD_RATES_FILE = path.join(DATA_DIR, 'gold_rates.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helper file functions
function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
  }
  return fallback;
}

function writeJsonFile<T>(filePath: string, data: T): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
  }
}

// Initialise Database Files if not present
if (!fs.existsSync(PRODUCTS_FILE)) {
  writeJsonFile(PRODUCTS_FILE, INITIAL_PRODUCTS);
}

const DEFAULT_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-101',
    name: 'Lady Eleanor Vance',
    email: 'eleanor.vance@luxury.com',
    phone: '+1 (555) 234-8901',
    message: 'Requesting a private view appointment for the Empress Royal Bridal Set in 22K Gold.',
    productId: 'aur-003',
    productName: 'Empress Royal Bridal Haar & Choker Set',
    productSKU: 'BD-22K-BRD-003',
    type: 'VIP Appointment',
    status: 'New',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'inq-102',
    name: 'Marcus Sterling',
    email: 'marcus@sterlingholdings.com',
    phone: '+1 (555) 987-6543',
    message: 'Inquiring about custom engraving on the Architectural Onyx Signet Ring.',
    productId: 'aur-008',
    productName: 'Architectural Onyx Signet Ring for Men in 18K Gold',
    productSKU: 'MN-18K-SGN-008',
    type: 'Product Quote',
    status: 'Contacted',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

if (!fs.existsSync(INQUIRIES_FILE)) {
  writeJsonFile(INQUIRIES_FILE, DEFAULT_INQUIRIES);
}

const DEFAULT_RATES: GoldRates = {
  rate24KPerGram: 82.50,
  rate22KPerGram: 75.60,
  rate18KPerGram: 62.10,
  currency: 'USD',
  lastUpdated: new Date().toISOString()
};

if (!fs.existsSync(GOLD_RATES_FILE)) {
  writeJsonFile(GOLD_RATES_FILE, DEFAULT_RATES);
}

if (!fs.existsSync(ADMIN_FILE)) {
  const defaultUser = process.env.ADMIN_USERNAME || 'admin';
  const defaultPass = process.env.ADMIN_PASSWORD || 'aurelia123';
  const defaultAdmin = {
    username: defaultUser,
    passwordHash: bcrypt.hashSync(defaultPass, 10),
    role: 'Super Admin'
  };
  writeJsonFile(ADMIN_FILE, defaultAdmin);
}

if (!fs.existsSync(CUSTOM_ORDERS_FILE)) {
  writeJsonFile(CUSTOM_ORDERS_FILE, []);
}

// Configure Multer for local uploads
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, 'jewelry-' + uniqueSuffix + ext);
  }
});

const upload = multer({ storage });

async function startServer() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '10mb' }));
  app.use('/uploads', express.static(uploadDir));

  // Middleware for Admin authentication check
  const authenticateAdmin = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
    }

    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      (req as any).adminUser = decoded;
      next();
    } catch (err) {
      return res.status(401).json({ error: 'Unauthorized: Invalid or expired session' });
    }
  };

  // ----------------------------------------------------
  // API ROUTES
  // ----------------------------------------------------

  // 1. Get Gold Rates
  app.get('/api/gold-rates', (_req, res) => {
    const rates = readJsonFile<GoldRates>(GOLD_RATES_FILE, DEFAULT_RATES);
    res.json(rates);
  });

  // Update Gold Rates (Admin)
  app.put('/api/gold-rates', authenticateAdmin, (req, res) => {
    const { rate24KPerGram, rate22KPerGram, rate18KPerGram } = req.body;
    const updatedRates: GoldRates = {
      rate24KPerGram: Number(rate24KPerGram) || 82.50,
      rate22KPerGram: Number(rate22KPerGram) || 75.60,
      rate18KPerGram: Number(rate18KPerGram) || 62.10,
      currency: 'USD',
      lastUpdated: new Date().toISOString()
    };
    writeJsonFile(GOLD_RATES_FILE, updatedRates);
    res.json({ message: 'Gold rates updated successfully', rates: updatedRates });
  });

  // 2. Get Products (Supports search, filter, sorting)
  app.get('/api/products', (req, res) => {
    let products = readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
    const { category, purity, minPrice, maxPrice, trending, bestseller, newArrival, search, sort, availability } = req.query;

    if (category && category !== 'All') {
      products = products.filter(p => p.category === category);
    }

    if (purity && purity !== 'All') {
      products = products.filter(p => p.purity === purity);
    }

    if (availability && availability !== 'All') {
      products = products.filter(p => p.availability === availability);
    }

    if (trending === 'true') {
      products = products.filter(p => p.trending);
    }

    if (bestseller === 'true') {
      products = products.filter(p => p.bestseller);
    }

    if (newArrival === 'true') {
      products = products.filter(p => p.newArrival);
    }

    if (minPrice) {
      products = products.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      products = products.filter(p => p.price <= Number(maxPrice));
    }

    if (search) {
      const q = String(search).toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    }

    if (sort) {
      if (sort === 'price-asc') {
        products.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        products.sort((a, b) => b.price - a.price);
      } else if (sort === 'weight-desc') {
        products.sort((a, b) => b.weightGrams - a.weightGrams);
      } else if (sort === 'newest') {
        products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
    }

    res.json(products);
  });

  // Get Single Product
  app.get('/api/products/:id', (req, res) => {
    const products = readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
    const product = products.find(p => p.id === req.params.id || p.sku === req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Jewellery piece not found' });
    }
    res.json(product);
  });

  // Create Product (Admin)
  app.post('/api/products', authenticateAdmin, (req, res) => {
    const products = readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
    const newProduct: Product = {
      id: 'aur-' + Date.now().toString().slice(-6),
      sku: req.body.sku || ('SKU-' + Math.floor(1000 + Math.random() * 9000)),
      name: req.body.name || 'Untitled Gold Piece',
      category: req.body.category || 'Necklaces',
      price: Number(req.body.price) || 1000,
      weightGrams: Number(req.body.weightGrams) || 10.0,
      purity: req.body.purity || '22K (916)',
      description: req.body.description || '',
      images: Array.isArray(req.body.images) && req.body.images.length > 0 
        ? req.body.images 
        : ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85'],
      trending: Boolean(req.body.trending),
      bestseller: Boolean(req.body.bestseller),
      newArrival: Boolean(req.body.newArrival),
      availability: req.body.availability || 'In Stock',
      makingChargePercent: Number(req.body.makingChargePercent) || 10,
      gemstones: req.body.gemstones || '',
      metalType: req.body.metalType || 'Yellow Gold',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    products.unshift(newProduct);
    writeJsonFile(PRODUCTS_FILE, products);
    res.status(201).json(newProduct);
  });

  // Update Product (Admin)
  app.put('/api/products/:id', authenticateAdmin, (req, res) => {
    const products = readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
    const index = products.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const existing = products[index];
    const updated: Product = {
      ...existing,
      ...req.body,
      id: existing.id,
      updatedAt: new Date().toISOString()
    };

    products[index] = updated;
    writeJsonFile(PRODUCTS_FILE, products);
    res.json(updated);
  });

  // Delete Product (Admin)
  app.delete('/api/products/:id', authenticateAdmin, (req, res) => {
    let products = readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
    const initialLen = products.length;
    products = products.filter(p => p.id !== req.params.id);
    if (products.length === initialLen) {
      return res.status(404).json({ error: 'Product not found' });
    }
    writeJsonFile(PRODUCTS_FILE, products);
    res.json({ message: 'Product deleted successfully', id: req.params.id });
  });

  // Bulk Delete Products (Admin)
  app.post('/api/products/bulk-delete', authenticateAdmin, (req, res) => {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'Array of ids is required' });
    }
    let products = readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);
    products = products.filter(p => !ids.includes(p.id));
    writeJsonFile(PRODUCTS_FILE, products);
    res.json({ message: `Successfully deleted ${ids.length} products` });
  });

  // 3. Image Upload Endpoint
  app.post('/api/upload', authenticateAdmin, upload.single('image'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded' });
    }
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ url: fileUrl, originalName: req.file.originalname });
  });

  // 4. Inquiries Endpoint
  app.get('/api/inquiries', authenticateAdmin, (_req, res) => {
    const inquiries = readJsonFile<Inquiry[]>(INQUIRIES_FILE, DEFAULT_INQUIRIES);
    res.json(inquiries);
  });

  app.post('/api/inquiries', (req, res) => {
    const { name, email, phone, message, productId, productName, productSKU, type } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Name, email, and phone are required' });
    }

    const inquiries = readJsonFile<Inquiry[]>(INQUIRIES_FILE, DEFAULT_INQUIRIES);
    const newInquiry: Inquiry = {
      id: 'inq-' + Date.now().toString().slice(-6),
      name,
      email,
      phone,
      message: message || '',
      productId,
      productName,
      productSKU,
      type: type || 'General Inquiry',
      status: 'New',
      createdAt: new Date().toISOString()
    };

    inquiries.unshift(newInquiry);
    writeJsonFile(INQUIRIES_FILE, inquiries);
    res.status(201).json({ message: 'Inquiry submitted successfully', inquiry: newInquiry });
  });

  app.patch('/api/inquiries/:id', authenticateAdmin, (req, res) => {
    const inquiries = readJsonFile<Inquiry[]>(INQUIRIES_FILE, DEFAULT_INQUIRIES);
    const index = inquiries.findIndex(i => i.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    if (req.body.status) {
      inquiries[index].status = req.body.status;
    }
    writeJsonFile(INQUIRIES_FILE, inquiries);
    res.json(inquiries[index]);
  });

  // 5. Custom Orders API
  app.get('/api/custom-orders', authenticateAdmin, (_req, res) => {
    const orders = readJsonFile<CustomOrderRequest[]>(CUSTOM_ORDERS_FILE, []);
    res.json(orders);
  });

  app.post('/api/custom-orders', (req, res) => {
    const { customerName, email, phone, category, preferredPurity, targetWeightGrams, budgetUSD, description, referenceImageUrl } = req.body;
    if (!customerName || !email || !phone) {
      return res.status(400).json({ error: 'Customer name, email, and phone are required' });
    }

    const orders = readJsonFile<CustomOrderRequest[]>(CUSTOM_ORDERS_FILE, []);
    const newOrder: CustomOrderRequest = {
      id: 'bspk-' + Date.now().toString().slice(-6),
      customerName,
      email,
      phone,
      category: category || 'Custom Jewellery',
      preferredPurity: preferredPurity || '22K (916)',
      targetWeightGrams: Number(targetWeightGrams) || 25,
      budgetUSD: Number(budgetUSD) || 3000,
      description: description || '',
      referenceImageUrl,
      status: 'Pending Review',
      createdAt: new Date().toISOString()
    };

    orders.unshift(newOrder);
    writeJsonFile(CUSTOM_ORDERS_FILE, orders);
    res.status(201).json({ message: 'Bespoke custom order request submitted', order: newOrder });
  });

  // 6. Admin Authentication & Brute-Force Protection
  const loginAttempts = new Map<string, { count: number; lockUntil: number }>();

  // Periodic cleanup of expired lockout records to keep memory usage minimal and efficient
  setInterval(() => {
    const now = Date.now();
    for (const [ip, entry] of loginAttempts.entries()) {
      if (entry.lockUntil < now) {
        loginAttempts.delete(ip);
      }
    }
  }, 30 * 60 * 1000);

  app.post('/api/admin/login', (req, res) => {
    const rawUsername = req.body?.username;
    const rawPassword = req.body?.password;

    if (!rawUsername || !rawPassword || typeof rawUsername !== 'string' || typeof rawPassword !== 'string') {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const username = rawUsername.trim();
    const password = rawPassword;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password cannot be empty' });
    }

    const clientIp = (req.ip || req.headers['x-forwarded-for'] || 'client').toString();
    const now = Date.now();
    const attempt = loginAttempts.get(clientIp);

    if (attempt && attempt.lockUntil > now) {
      const remainingMinutes = Math.ceil((attempt.lockUntil - now) / 60000);
      return res.status(429).json({
        error: `Security lock active: Too many failed login attempts. Access locked for ${remainingMinutes} minute(s).`
      });
    }

    const defaultUser = process.env.ADMIN_USERNAME || 'admin';
    const defaultPass = process.env.ADMIN_PASSWORD || 'aurelia123';
    const adminData = readJsonFile<{ username: string; passwordHash: string; role: string }>(ADMIN_FILE, {
      username: defaultUser,
      passwordHash: bcrypt.hashSync(defaultPass, 10),
      role: 'Super Admin'
    });

    const isMatch = username === adminData.username && bcrypt.compareSync(password, adminData.passwordHash);

    if (!isMatch) {
      const currentCount = (attempt ? attempt.count : 0) + 1;
      let lockUntil = 0;
      if (currentCount >= 5) {
        lockUntil = now + 15 * 60 * 1000; // 15-minute security lock after 5 failures
      }
      loginAttempts.set(clientIp, { count: currentCount, lockUntil });

      if (currentCount >= 5) {
        return res.status(429).json({
          error: 'Security alert: 5 failed login attempts detected. Admin portal access locked for 15 minutes.'
        });
      }

      return res.status(401).json({
        error: `Invalid admin credentials. (${5 - currentCount} attempts remaining before temporary security lock)`
      });
    }

    // Reset failed attempts on successful authentication
    loginAttempts.delete(clientIp);

    const token = jwt.sign(
      { username: adminData.username, role: adminData.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      admin: {
        username: adminData.username,
        role: adminData.role
      }
    });
  });

  app.get('/api/admin/verify', authenticateAdmin, (req, res) => {
    res.json({ valid: true, admin: (req as any).adminUser });
  });

  // 7. AI Styling Assistant API (Server-Side Gemini Integration)
  app.post('/api/ai/styling-assistant', async (req, res) => {
    const { occasion, recipient, stylePreference, budgetUSD } = req.body;
    const products = readJsonFile<Product[]>(PRODUCTS_FILE, INITIAL_PRODUCTS);

    // If Gemini API Key is available, invoke Gemini AI model
    if (process.env.GEMINI_API_KEY) {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const catalogContext = products.map(p => `ID: ${p.id} | Name: ${p.name} | Category: ${p.category} | Purity: ${p.purity} | Price: $${p.price} | Weight: ${p.weightGrams}g | Desc: ${p.description}`).join('\n');

        const prompt = `You are a world-class Fine Jewellery Stylist and Diamond Connoisseur for PARTH DIAMOND.
Client Preferences:
- Occasion: ${occasion || 'Special Celebration'}
- Recipient/Wearer: ${recipient || 'Self'}
- Preferred Style aesthetic: ${stylePreference || 'Classic Royal Gold'}
- Target Budget: $${budgetUSD || 'Flexible'}

Available Parth Diamond Inventory Catalog:
${catalogContext}

Tasks:
1. Recommend 2 to 3 specific product IDs from the inventory above that best match the client's needs.
2. Provide an elegant 2-3 sentence personalized styling advice narrative written in a sophisticated, opulent tone.
3. Provide a brief recommendation on gold care and styling pairing.

Respond strictly in valid JSON format with keys:
"recommendedItemIds": ["id1", "id2"],
"stylingAdvice": "Your narrative here...",
"matchingOccasion": "Occasion rationale...",
"careTips": "Gold care tip..."`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json'
          }
        });

        const text = response.text || '';
        const parsed = JSON.parse(text);
        return res.json(parsed);
      } catch (err) {
        console.error('Gemini AI Styling error:', err);
      }
    }

    // Smart fallback recommendation if Gemini key is absent or fails
    const filtered = products.filter(p => {
      if (budgetUSD && Number(budgetUSD) > 0) {
        return p.price <= Number(budgetUSD) * 1.2;
      }
      return true;
    });

    const recommended = (filtered.length > 0 ? filtered : products).slice(0, 3);

    res.json({
      recommendedItemIds: recommended.map(r => r.id),
      stylingAdvice: `For your ${occasion || 'special occasion'}, we recommend timeless 22K and 18K solid gold pieces crafted with hand-engraved motifs. The warm glow of hallmarked yellow gold complements opulent evening wear and formal attire seamlessly.`,
      matchingOccasion: `${occasion || 'Celebration'} & Heritage Gala`,
      careTips: 'Store individual gold jewellery pieces in plush velvet cases to prevent micro-scratches. Clean periodically with mild lukewarm soapy water and soft lint-free microfiber cloth.'
    });
  });

  // ----------------------------------------------------
  // VITE / STATIC FILE SERVING
  // ----------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✨ Parth Diamond Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
