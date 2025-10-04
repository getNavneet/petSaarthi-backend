
// Payment Schema for tracking payments
const paymentSchema = new Schema({
  appointment: {
    type: Schema.Types.ObjectId,
    ref: 'Appointment',
    required: true
  },
  customer: {
    type: Schema.Types.ObjectId,
    ref: 'CustomerProfile',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  paymentMethod: {
    type: String,
    required: true,
    enum: ['cash', 'card', 'upi', 'net-banking', 'wallet']
  },
  transactionId: String,
  status: {
    type: String,
    required: true,
    enum: ['pending', 'success', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentDate: {
    type: Date,
    default: Date.now
  },
  refundAmount: {
    type: Number,
    min: 0,
    default: 0
  },
  refundDate: Date
}, {
  timestamps: true
});

paymentSchema.index({ appointment: 1 });
paymentSchema.index({ customer: 1 });
paymentSchema.index({ status: 1 });

const Payment = mongoose.model('Payment', paymentSchema);
