const customerProfileSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: { type: String, default: 'India' }
  },
  emergencyContact: {
    name: String,
    phone: String,
    relation: String
  },
  preferredCommunication: {
    type: String,
    enum: ['email', 'sms', 'phone'],
    default: 'email'
  }
}, {
  timestamps: true
});

customerProfileSchema.index({ userId: 1 });

const CustomerProfile = mongoose.model('CustomerProfile', customerProfileSchema);
