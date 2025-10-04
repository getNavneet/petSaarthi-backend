import mongoose, { Schema } from "mongoose";

const groomerProfileSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  servicesOffered: {
    type: [String],
    required: true,
    enum: ['basic-wash', 'full-grooming', 'nail-trimming', 'ear-cleaning', 'teeth-cleaning', 'flea-treatment', 'styling', 'de-shedding']
  },
  experience: {
    type: Number,
    required: true,
    min: 0
  },
  rating: {
    average: { type: Number, default: 0, min: 0, max: 5 },
    count: { type: Number, default: 0 }
  },
  servicePricing: [{
    service: {
      type: String,
      enum: ['basic-wash', 'full-grooming', 'nail-trimming', 'ear-cleaning', 'teeth-cleaning', 'flea-treatment', 'styling', 'de-shedding']
    },
    price: { type: Number, min: 0 },
    duration: { type: Number, min: 15 } // duration in minutes
  }],
  certifications: [String],
  workingAreas: [String], // e.g., ['Downtown', 'North Park']
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

groomerProfileSchema.index({ userId: 1 });
groomerProfileSchema.index({ servicesOffered: 1 });

const GroomerProfile = mongoose.model('GroomerProfile', groomerProfileSchema);

export default GroomerProfile;
