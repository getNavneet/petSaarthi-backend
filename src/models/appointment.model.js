const appointmentSchema = new Schema({
  customer: {
    type: Schema.Types.ObjectId,
    ref: 'CustomerProfile',
    required: true
  },
  pet: {
    type: Schema.Types.ObjectId,
    ref: 'Pet',
    required: true
  },
  serviceProvider: {
    type: Schema.Types.ObjectId,
    required: true,
    refPath: 'serviceProviderType'
  },
  serviceProviderType: {
    type: String,
    required: true,
    enum: ['DoctorProfile', 'GroomerProfile']
  },
  schedule: {
    type: Schema.Types.ObjectId,
    ref: 'Schedule',
    required: true
  },
  serviceType: {
    type: String,
    required: true,
    enum: ['consultation', 'vaccination', 'surgery', 'grooming', 'check-up', 'emergency', 'follow-up', 'dental', 'boarding']
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled', 'no-show'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'emergency'],
    default: 'medium'
  },
  reasonForVisit: {
    type: String,
    required: true
  },
  symptoms: [String],
  diagnosis: String,
  treatment: String,
  prescriptions: [{
    medication: String,
    dosage: String,
    frequency: String,
    duration: String,
    instructions: String
  }],
  notes: String,
  followUpRequired: {
    type: Boolean,
    default: false
  },
  followUpDate: Date,
  totalCost: {
    type: Number,
    min: 0
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'partially-paid', 'refunded'],
    default: 'pending'
  },
  rating: {
    score: { type: Number, min: 1, max: 5 },
    feedback: String,
    ratedAt: Date
  }
}, {
  timestamps: true
});

appointmentSchema.index({ customer: 1 });
appointmentSchema.index({ pet: 1 });
appointmentSchema.index({ serviceProvider: 1 });
appointmentSchema.index({ schedule: 1 });
appointmentSchema.index({ status: 1 });
appointmentSchema.index({ createdAt: -1 });

const Appointment = mongoose.model('Appointment', appointmentSchema);
