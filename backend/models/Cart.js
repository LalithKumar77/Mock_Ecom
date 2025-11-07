import mongoose from "mongoose";



const cartItemSchema = new mongoose.Schema({
    // link by public product id (string) rather than Mongo ObjectId
    productId: { type: String, required: true },
    name : { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, default: 1 }
});

const cartSchema = new mongoose.Schema({
    owner:{
        type: String,
        default : 'default'
    },
    items : [cartItemSchema]

},{ timestamps: true });

const Cart = mongoose.models?.Cart || mongoose.model("Cart", cartSchema);

export default Cart;