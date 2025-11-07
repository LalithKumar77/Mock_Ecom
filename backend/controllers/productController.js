import Product from '../models/Product.js';

const MOCK_PRODUCTS = [
  {
    name: "Wireless Bluetooth Earbuds",
    description: "True wireless earbuds with noise cancellation and 24-hour battery life.",
    price: 2499,
    url: "https://images.unsplash.com/photo-1585386959984-a415522316e0"
  },
  {
    name: "Smart Fitness Band",
    description: "Water-resistant fitness tracker with heart rate and sleep monitor.",
    price: 1899,
    url: "https://images.unsplash.com/photo-1603791452906-c7e9b1d14ef1"
  },
  {
    name: "Mechanical Gaming Keyboard",
    description: "RGB backlit mechanical keyboard with blue switches for gamers.",
    price: 4499,
    url: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68"
  },
  {
    name: "4K Ultra HD Smart TV (43 inch)",
    description: "Android-based smart TV with voice assistant and OTT apps.",
    price: 29999,
    url: "https://images.unsplash.com/photo-1587825140708-6a9b16b9a3e0"
  },
  {
    name: "Wireless Mouse",
    description: "Ergonomic mouse with adjustable DPI and silent click design.",
    price: 799,
    url: "https://images.unsplash.com/photo-1587829741301-dc798b83add3"
  },
  {
    name: "Laptop Backpack",
    description: "Waterproof backpack with USB charging port and anti-theft design.",
    price: 1599,
    url: "https://images.unsplash.com/photo-1582738412016-3659d3c6e5e4"
  },
  {
    name: "Portable Bluetooth Speaker",
    description: "Compact speaker with deep bass and 10-hour playback time.",
    price: 2199,
    url: "https://images.unsplash.com/photo-1616596870637-4f8b64f6d8aa"
  },
  {
    name: "Smartphone (128GB, 6GB RAM)",
    description: "Fast processor, dual camera, and long battery backup.",
    price: 14999,
    url: "https://images.unsplash.com/photo-1510557880182-3f8c5f7e8fd4"
  },
  {
    name: "Electric Kettle 1.5L",
    description: "Stainless steel electric kettle with auto shut-off feature.",
    price: 999,
    url: "https://images.unsplash.com/photo-1616628188477-0e27f9b75e93"
  },
  {
    name: "Running Shoes (Men)",
    description: "Lightweight breathable sports shoes for daily wear and workouts.",
    price: 2799,
    url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  }
];
  

async function getProducts(req, res) {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(MOCK_PRODUCTS);
    }
    const products = await Product.find().select('productId name price description url');
    return res.json(products.map(p => 
      ({ 
        id: p.productId,
        name: p.name, 
        price: p.price,
        description: p.description,
        url: p.url
      })));
  } catch (err) {
    console.error('getProducts error', err);
    return res.status(500).json({ error: 'Failed to get products' });
  }
}

export { getProducts };