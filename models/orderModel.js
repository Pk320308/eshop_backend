import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    products: [
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true }
  }
]
,
    buyer: {
      type: mongoose.ObjectId,
      ref: "users",
      // required: true,
    },
    payment: {
      type: Object,
      default: {},
    },
    
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    status: {
      type: String,
      enum: ["Not Process", "Processing", "Shipped", "Delivered", "Cancel"],
      default: "Not Process",
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    shippingAddress: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
