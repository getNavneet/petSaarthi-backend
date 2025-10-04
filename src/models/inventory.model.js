const inventorySchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  category: {
    type: String,
    required: true,
    enum: ['medicine', 'vaccine', 'surgical-supplies', 'grooming-supplies', 'food', 'toys', 'accessories', 'equipment', 'cleaning-supplies']
  },
  subcategory: String,
  description: {
    type: String,
    maxlength: 500
  },
  sku: {
    type: String,
    unique: true,
    required: true
  },
  barcode: String,
  quantity: {
    current: { type: Number, required: true, min: 0 },
    minimum: { type: Number, required: true, min: 0 },
    maximum: { type: Number, required: true }
  },
  unit: {
    type: String,
    required: true,
    enum: ['pieces', 'bottles', 'boxes', 'kg', 'grams', 'liters', 'ml']
  },
  price: {
    cost: { type: Number, required: true, min: 0 },
    selling: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'INR' }
  },
  supplier: {
    name: { type: String, required: true },
    contact: String,
    email: String,
    address: String
  },
  manufacturingDate: Date,
  expiryDate: Date,
  batchNumber: String,
  location: {
    shelf: String,
    row: String,
    section: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lowStockAlert: {
    type: Boolean,
    default: false
  },
  lastRestocked: Date,
  managedBy: {
    type: Schema.Types.ObjectId,
    ref: 'AdminProfile'
  }
}, {
  timestamps: true
});

inventorySchema.index({ category: 1 });
inventorySchema.index({ sku: 1 });
inventorySchema.index({ 'quantity.current': 1 });
inventorySchema.index({ expiryDate: 1 });

const Inventory = mongoose.model('Inventory', inventorySchema);
