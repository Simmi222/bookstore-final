import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/Book.js';

dotenv.config();

const books = [
  {
    name: "To Kill a Mockingbird",
    title: "A gripping tale of racial injustice and childhood innocence",
    author: "Harper Lee",
    description: "Set in the American South during the 1930s, this timeless novel explores themes of racial injustice, moral growth, and the loss of innocence through the eyes of Scout Finch.",
    price: 0,
    category: "free",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop",
    pages: 376,
    language: "English",
    publisher: "J.B. Lippincott & Co.",
    rating: 4.8
  },
  {
    name: "1984",
    title: "A dystopian masterpiece about totalitarian control",
    author: "George Orwell",
    description: "In a world where Big Brother watches everything, Winston Smith struggles to retain his humanity in this chilling vision of a totalitarian future.",
    price: 0,
    category: "free",
    image: "https://images.unsplash.com/photo-1495640452828-3df6795cf69b?w=300&h=400&fit=crop",
    pages: 328,
    language: "English",
    publisher: "Secker & Warburg",
    rating: 4.7
  },
  {
    name: "Pride and Prejudice",
    title: "A witty romance of manners and misunderstandings",
    author: "Jane Austen",
    description: "Follow Elizabeth Bennet as she navigates love, family, and social expectations in Georgian England in this beloved romantic classic.",
    price: 0,
    category: "free",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
    pages: 432,
    language: "English",
    publisher: "T. Egerton",
    rating: 4.6
  },
  {
    name: "The Great Gatsby",
    title: "The quintessential American novel of the Jazz Age",
    author: "F. Scott Fitzgerald",
    description: "A tragic tale of love, wealth, and the American Dream set in the glittering world of 1920s New York.",
    price: 0,
    category: "free",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
    pages: 180,
    language: "English",
    publisher: "Charles Scribner's Sons",
    rating: 4.5
  },
  {
    name: "Lord of the Rings",
    title: "Epic fantasy adventure in Middle-earth",
    author: "J.R.R. Tolkien",
    description: "Join Frodo and the Fellowship on their perilous quest to destroy the One Ring and save Middle-earth from the Dark Lord Sauron.",
    price: 0,
    category: "free",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
    pages: 1216,
    language: "English",
    publisher: "George Allen & Unwin",
    rating: 4.9
  },
  {
    name: "Clean Code",
    title: "A handbook of agile software craftsmanship",
    author: "Robert C. Martin",
    description: "Learn the principles of writing clean, maintainable code that your fellow developers will thank you for.",
    price: 799,
    category: "technology",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=400&fit=crop",
    pages: 464,
    language: "English",
    publisher: "Prentice Hall",
    rating: 4.4
  },
  {
    name: "The Lean Startup",
    title: "How today's entrepreneurs use continuous innovation to create radically successful businesses",
    author: "Eric Ries",
    description: "A revolutionary approach to building and launching successful businesses through validated learning and rapid iteration.",
    price: 589,
    category: "business",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
    pages: 336,
    language: "English",
    publisher: "Crown Business",
    rating: 4.3
  },
  {
    name: "Atomic Habits",
    title: "Tiny changes, remarkable results",
    author: "James Clear",
    description: "Transform your life with the power of atomic habits - small changes that compound into remarkable results.",
    price: 650,
    category: "health",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop",
    pages: 320,
    language: "English",
    publisher: "Avery",
    rating: 4.7
  },
  {
    name: "Sapiens",
    title: "A brief history of humankind",
    author: "Yuval Noah Harari",
    description: "Explore the entire history of humanity from the Stone Age to the present, examining how we became the dominant species.",
    price: 720,
    category: "education",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
    pages: 512,
    language: "English",
    publisher: "Harvill Secker",
    rating: 4.6
  },
  {
    name: "The Psychology of Money",
    title: "Timeless lessons on wealth, greed, and happiness",
    author: "Morgan Housel",
    description: "Understand the strange ways people think about money and learn how to make better financial decisions.",
    price: 450,
    category: "business",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=400&fit=crop",
    pages: 256,
    language: "English",
    publisher: "Harriman House",
    rating: 4.5
  },
  {
    name: "You Don't Know JS",
    title: "Comprehensive guide to JavaScript mastery",
    author: "Kyle Simpson",
    description: "Deep dive into the core mechanisms of JavaScript and become a better JavaScript developer.",
    price: 890,
    category: "technology",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=400&fit=crop",
    pages: 300,
    language: "English",
    publisher: "O'Reilly Media",
    rating: 4.8
  },
  {
    name: "Mindset",
    title: "The new psychology of success",
    author: "Carol S. Dweck",
    description: "Discover how your mindset can dramatically impact your success in business, education, sports, and relationships.",
    price: 380,
    category: "education",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop",
    pages: 320,
    language: "English",
    publisher: "Random House",
    rating: 4.4
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/newbookstore');
    console.log('✅ Connected to MongoDB');

    // Clear existing books
    await Book.deleteMany({});
    console.log('🗑️ Cleared existing books');

    // Insert new books
    await Book.insertMany(books);
    console.log('📚 Successfully seeded database with books');

    // Close connection
    await mongoose.connection.close();
    console.log('🔐 Database connection closed');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();