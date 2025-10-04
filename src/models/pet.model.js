const petSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  type: {
    type: String,
    required: true,
    enum: ['dog', 'cat', 'bird', 'rabbit', 'hamster', 'guinea-pig', 'fish', 'reptile', 'other'],
    lowercase: true
  },
  breed: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    years: { type: Number, min: 0, default: 0 },
    months: { type: Number, min: 0, max: 11, default: 0 }
  },
  weight: {
    value: { type: Number, required: true, min: 0 },
    unit: { type: String, enum: ['kg', 'lbs'], default: 'kg' }
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'unknown'],
    required: true
  },
  color: String,
  owner: {
    type: Schema.Types.ObjectId,
    ref: 'CustomerProfile',
    required: true
  },
  medicalHistory: [{
    condition: String,
    diagnosedDate: Date,
    treatment: String,
    doctor: { type: Schema.Types.ObjectId, ref: 'DoctorProfile' },
    status: { type: String, enum: ['active', 'resolved', 'chronic'], default: 'active' },
    notes: String
  }],
  vaccinationRecords: [{
    vaccine: String,
    dateAdministered: { type: Date, required: true },
    nextDueDate: Date,
    doctor: { type: Schema.Types.ObjectId, ref: 'DoctorProfile' },
    clinic: { type: Schema.Types.ObjectId, ref: 'Clinic' },
    batchNumber: String,
    notes: String
  }],
  allergies: [String],
  medications: [{
    name: String,
    dosage: String,
    frequency: String,
    startDate: Date,
    endDate: Date,
    prescribedBy: { type: Schema.Types.ObjectId, ref: 'DoctorProfile' }
  }],
  microchipId: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

petSchema.index({ owner: 1 });
petSchema.index({ type: 1 });
petSchema.index({ microchipId: 1 });

const Pet = mongoose.model('Pet', petSchema);
