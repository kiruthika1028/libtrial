const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/library-system';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'librarian'], default: 'user' },
}, { timestamps: true });

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  availableCopies: { type: Number, required: true, default: 1 },
  coverImage: { type: String, default: 'https://via.placeholder.com/150' },
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Book = mongoose.models.Book || mongoose.model('Book', BookSchema);

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Book.deleteMany({});
    console.log('Cleared existing data');

    const hashedLibrarianPassword = await bcrypt.hash('librarian123', 10);
    const hashedUserPassword = await bcrypt.hash('user123', 10);

    await User.create([
      { name: 'Admin Librarian', email: 'librarian@example.com', password: hashedLibrarianPassword, role: 'librarian' },
      { name: 'Test User', email: 'user@example.com', password: hashedUserPassword, role: 'user' },
    ]);
    console.log('Created sample users (librarian@example.com, user@example.com)');

    await Book.create([
      { 
        title: 'The Great Gatsby', 
        author: 'F. Scott Fitzgerald', 
        isbn: '9780743273565', 
        category: 'Fiction', 
        quantity: 5, 
        availableCopies: 5, 
        coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Clean Code', 
        author: 'Robert C. Martin', 
        isbn: '9780132350884', 
        category: 'Technology', 
        quantity: 3, 
        availableCopies: 3, 
        coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'To Kill a Mockingbird', 
        author: 'Harper Lee', 
        isbn: '9780060935467', 
        category: 'Fiction', 
        quantity: 4, 
        availableCopies: 4, 
        coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Design Patterns', 
        author: 'Erich Gamma', 
        isbn: '9780201633610', 
        category: 'Technology', 
        quantity: 2, 
        availableCopies: 2, 
        coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'The Hobbit', 
        author: 'J.R.R. Tolkien', 
        isbn: '9780547928227', 
        category: 'Fantasy', 
        quantity: 6, 
        availableCopies: 6, 
        coverImage: 'https://images.unsplash.com/photo-1621350233020-04401326bd9c?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: '1984', 
        author: 'George Orwell', 
        isbn: '9780451524935', 
        category: 'Dystopian', 
        quantity: 4, 
        availableCopies: 4, 
        coverImage: 'https://images.unsplash.com/photo-1543004218-ee141104ba01?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Atomic Habits', 
        author: 'James Clear', 
        isbn: '9780735211292', 
        category: 'Self-Help', 
        quantity: 10, 
        availableCopies: 10, 
        coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'The Pragmatic Programmer', 
        author: 'Andrew Hunt', 
        isbn: '9780135957059', 
        category: 'Technology', 
        quantity: 3, 
        availableCopies: 3, 
        coverImage: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Sapiens', 
        author: 'Yuval Noah Harari', 
        isbn: '9780062316097', 
        category: 'History', 
        quantity: 5, 
        availableCopies: 5, 
        coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Dune', 
        author: 'Frank Herbert', 
        isbn: '9780441172719', 
        category: 'Science Fiction', 
        quantity: 3, 
        availableCopies: 3, 
        coverImage: 'https://images.unsplash.com/photo-1506466010722-395ee2bef877?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'The Shining', 
        author: 'Stephen King', 
        isbn: '9780307743657', 
        category: 'Horror', 
        quantity: 4, 
        availableCopies: 4, 
        coverImage: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'The Alchemist', 
        author: 'Paulo Coelho', 
        isbn: '9780062315007', 
        category: 'Fiction', 
        quantity: 7, 
        availableCopies: 7, 
        coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Thinking, Fast and Slow', 
        author: 'Daniel Kahneman', 
        isbn: '9780374275631', 
        category: 'Psychology', 
        quantity: 5, 
        availableCopies: 5, 
        coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Brave New World', 
        author: 'Aldous Huxley', 
        isbn: '9780060850524', 
        category: 'Dystopian', 
        quantity: 3, 
        availableCopies: 3, 
        coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'The Psychology of Money', 
        author: 'Morgan Housel', 
        isbn: '9780857197689', 
        category: 'Finance', 
        quantity: 8, 
        availableCopies: 8, 
        coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Zero to One', 
        author: 'Peter Thiel', 
        isbn: '9780804139298', 
        category: 'Business', 
        quantity: 5, 
        availableCopies: 5, 
        coverImage: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Deep Work', 
        author: 'Cal Newport', 
        isbn: '9781455586691', 
        category: 'Productivity', 
        quantity: 6, 
        availableCopies: 6, 
        coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'The Art of War', 
        author: 'Sun Tzu', 
        isbn: '9781590302255', 
        category: 'Philosophy', 
        quantity: 10, 
        availableCopies: 10, 
        coverImage: 'https://images.unsplash.com/photo-1532012197367-6010f7e9d355?auto=format&fit=crop&q=80&w=300&h=400' 
      },
      { 
        title: 'Educated', 
        author: 'Tara Westover', 
        isbn: '9780399590504', 
        category: 'Memoir', 
        quantity: 4, 
        availableCopies: 4, 
        coverImage: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=300&h=400' 
      }
    ]);
    console.log('Created sample books');

    console.log('Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seed();

