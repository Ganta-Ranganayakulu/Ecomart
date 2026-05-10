import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    location: { type: String, required: true },
    phone: { type: String, default: '' },
    isApproved: { type: Boolean, default: false }
  },
  { timestamps: true }
);

const Shop = mongoose.model('Shop', shopSchema);

export default Shop;
