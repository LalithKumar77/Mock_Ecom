import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

function computeTotal(items) {
  return items.reduce((s, it) => s + (it.price || 0) * (it.qty || 0), 0);
}

function mergeItems(items) {
  const map = new Map();
  for (const it of items || []) {
    const key = String(it.productId || it.product || it.name);
    if (!map.has(key)) {
     
      map.set(key, { productId: it.productId, name: it.name, price: it.price, qty: Number(it.qty || 0) });
    } else {
      const existing = map.get(key);
      existing.qty = (existing.qty || 0) + Number(it.qty || 0);
      map.set(key, existing);
    }
  }
  return Array.from(map.values());
}

async function getCart(req, res) {
  try {
    const owner = req.user?.userId || 'default';
    let cart = await Cart.findOne({ owner });
    if (!cart) {
      // new cart for user
      cart = new Cart({ owner, items: [] });
      await cart.save();
    }
      // sanitize/merge duplicate items (in case older entries created duplicates)
      const merged = mergeItems(cart.items);
      if (merged.length !== cart.items.length) {
        cart.items = merged;
        await cart.save();
      }
      const total = computeTotal(cart.items);
      return res.json({ items: cart.items, total });
  } catch (err) {
    console.error('getCart error', err);
    return res.status(500).json({ error: 'Failed to get cart' });
  }
}

async function addToCart(req, res) {
    try{
      const { productId, qty } = req.body;
      if(!productId) 
        return res.status(400).json({ error: 'productId is required' });
      const quantity = Math.max(1, parseInt(qty || 1, 10));

      const product = await Product.findOne({ productId });
      if(!product)
        return  res.status(404).json({ error: 'Product not found' });

       const owner = req.user?.userId || 'default';
       console.log('Adding to cart for owner:', owner);

       let cart = await Cart.findOne({owner});
       if(!cart){
          cart = new Cart({ owner, items: [] });
       }

       const existing = cart.items.find(i => i.productId === product.productId);
       if (existing) {
         existing.qty = existing.qty + quantity;
       } else {
         cart.items.push({
           productId: product.productId,
           name: product.name,
           price: product.price,
           qty: quantity
         });
       }
       // save and merge duplicates if any
       await cart.save();
       const mergedAfterAdd = mergeItems(cart.items);
       if (mergedAfterAdd.length !== cart.items.length) {
         cart.items = mergedAfterAdd;
         await cart.save();
       }
       const total = computeTotal(cart.items);
       return res.status(201).json({ items: cart.items, total });

    }catch(err){
      console.error('addToCart error', err);
      return res.status(500).json({ error: 'Failed to add to cart' });
    }
}

async function removeFromCart(req, res) {
  try {
    const itemId = req.params.id;
    console.log('removeFromCart itemId:', itemId);
    if (!itemId) 
      return res.status(400).json({ error: 'item id is required' });

    const owner = req.user?.userId || 'default';
    let cart = await Cart.findOne({ owner });

    if (!cart)
       return res.status(404).json({ error: 'Cart not found' });

    const before = cart.items.length;
    cart.items = cart.items.filter(i => String(i.productId) !== String(itemId));
      if (cart.items.length === before)
         return res.status(404).json({ error: 'Item not found in cart' });

    await cart.save();

      const total = computeTotal(cart.items);
      return res.json({ items: cart.items, total });
  } catch (err) {
    console.error('removeFromCart error', err);
    return res.status(500).json({ error: 'Failed to remove item' });
  }
}

async function updateCartItemQty(req, res) {
  try {
    const productId = req.params.id;
    const { action } = req.body;

    if (!productId) {
      return res.status(400).json({ error: 'productId is required in URL' });
    }

    if (!action || (action !== 'increment' && action !== 'decrement')) {
      return res.status(400).json({ error: 'action must be "increment" or "decrement"' });
    }

    const owner = req.user?.userId || 'default';
    let cart = await Cart.findOne({ owner });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const item = cart.items.find(i => String(i.productId) === String(productId));
    if (!item) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    // only increment or decrement actions
    if (action === 'increment') {
      item.qty = (item.qty || 0) + 1;
    } else if (action === 'decrement') {
      item.qty = Math.max(1, (item.qty || 0) - 1);
    }

    await cart.save();
    const total = computeTotal(cart.items);
    return res.json({ items: cart.items, total });
  } catch (err) {
    console.error('updateCartItemQty error', err);
    return res.status(500).json({ error: 'Failed to update item quantity' });
  }
}

async function checkout(req, res) {
  try {
    // cartItems array of { productId, qty }
    const provided = req.body.cartItems;
    if (!Array.isArray(provided) || provided.length === 0) {
      return res.status(400).json({ error: 'cartItems must be a non-empty array of { productId, qty }' });
    }

    // resolve productIds -> build items with name, price, qty
    const resolved = await Promise.all(provided.map(async (it) => {
      if (!it || !it.productId) return { __invalid: true };
      const qty = Number(it.qty || 1);
      if (isNaN(qty) || qty <= 0) return { __invalid: true };
      const p = await Product.findOne({ productId: it.productId });
      if (!p) return { __notFound: true, productId: it.productId };
      return { name: p.name, price: p.price, qty };
    }));

    if (resolved.some(r => r && r.__invalid)) {
      return res.status(400).json({ error: 'Each cartItem must include productId and a positive qty' });
    }

    const notFound = resolved.filter(r => r && r.__notFound).map(r => r.productId);
    if (notFound.length) {
      return res.status(404).json({ error: 'Some products not found', missing: notFound });
    }

    const items = resolved.filter(Boolean);
    const total = computeTotal(items);
    const receipt = { total, timestamp: new Date().toISOString(), items };

    const owner = req.user?.userId || 'default';
    const storedCart = await Cart.findOne({ owner });
    if (storedCart) {
      storedCart.items = [];
      await storedCart.save();
    }
    return res.json({ receipt });
  } catch (err) {
    console.error('checkout error', err);
    return res.status(500).json({ error: 'Checkout failed' });
  }
}

export { getCart, addToCart, removeFromCart, updateCartItemQty, checkout };