import mongoose from "mongoose";
import { nanoid } from 'nanoid';

const productSchema = new mongoose.Schema({
    productId: {
        type: String,
        default: () => nanoid(5),
        unique: true,
        index: true
    },
    name : {
        type: String,
        required: true
    },
    description :{
        type: String
    },
    price : {
        type: Number,
        required: true
    },
    url: {
        type: String,
    }
},{ timestamps: true }
);

const Product = mongoose.models?.Product || mongoose.model("Product", productSchema);

export default Product;