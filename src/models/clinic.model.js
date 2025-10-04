import mongoose, { Schema } from "mongoose";

const clinicSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    country: { type: String, default: 'India' },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    lowercase: true,
    trim: true
  },
  website: String,
  doctors: [{
    type: Schema.Types.ObjectId,
    ref: 'DoctorProfile'
  }],
  facilities: [{
    type: String,
    enum: ['surgery', 'x-ray', 'laboratory', 'pharmacy', 'emergency', 'boarding', 'grooming', 'parking']
  }],
  openingHours: [{
    day: {
      type: String,
      enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
    },
    openTime: String,
    closeTime: String,
    isClosed: { type: Boolean, default: false }
  }],
  rating: {
    average: { type: Number, default: 0, min: 0, max: 5 },
    count: { type: Number, default: 0 }
  },
  licenseNumber: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

clinicSchema.index({ 'address.city': 1 });
clinicSchema.index({ 'address.coordinates': '2dsphere' });

const Clinic = mongoose.model('Clinic', clinicSchema);

export default Clinic;
