import mongoose, { Schema } from 'mongoose';

const DonationSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    status: { type: String, enum: ['pending', 'success', 'failed'], default: 'pending' },
    paymentId: { type: String }, // Stripe Session ID or Payment Intent ID
}, { timestamps: true });

export default mongoose.models.Donation || mongoose.model('Donation', DonationSchema);
