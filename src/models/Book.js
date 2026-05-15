import mongoose from 'mongoose';

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  availableCopies: { type: Number, required: true, default: 1 },
  coverImage: { type: String, default: 'https://via.placeholder.com/150' },
}, { timestamps: true });

export default mongoose.models.Book || mongoose.model('Book', BookSchema);