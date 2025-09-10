/**
 * Database Module - Contains dummy data and data access functions
 * 
 * This module serves as a mock database layer for our GraphQL server.
 * In a real application, this would connect to an actual database like MongoDB, PostgreSQL, etc.
 */

// User interface defining the structure of a user object
export interface User {
  id: string;          // Unique identifier for the user
  name: string;        // Full name of the user
  email: string;       // Email address of the user
  age: number;         // Age of the user in years
}

// Book interface defining the structure of a book object
export interface Book {
  id: string;          // Unique identifier for the book
  title: string;       // Title of the book
  author: string;      // Author name
  publishedYear: number; // Year the book was published
  genre: string;       // Genre/category of the book
}

/**
 * Dummy Users Data
 * 
 * This array contains sample user data that simulates what would
 * typically be stored in a users table in a real database
 */
export const users: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    age: 30
  },
  {
    id: "2", 
    name: "Jane Smith",
    email: "jane.smith@example.com",
    age: 25
  },
  {
    id: "3",
    name: "Mike Johnson", 
    email: "mike.johnson@example.com",
    age: 35
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com", 
    age: 28
  }
];

/**
 * Dummy Books Data
 * 
 * This array contains sample book data that simulates what would
 * typically be stored in a books table in a real database
 */
export const books: Book[] = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    publishedYear: 1925,
    genre: "Fiction"
  },
  {
    id: "2",
    title: "To Kill a Mockingbird", 
    author: "Harper Lee",
    publishedYear: 1960,
    genre: "Fiction"
  },
  {
    id: "3",
    title: "1984",
    author: "George Orwell",
    publishedYear: 1949,
    genre: "Dystopian Fiction"
  },
  {
    id: "4",
    title: "Pride and Prejudice",
    author: "Jane Austen", 
    publishedYear: 1813,
    genre: "Romance"
  },
  {
    id: "5",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    publishedYear: 1951,
    genre: "Coming-of-age Fiction"
  }
];

/**
 * Data Access Functions
 * 
 * These functions simulate database operations and would typically
 * contain SQL queries or database ORM calls in a real application
 */

/**
 * Get all users from the database
 * @returns Promise<User[]> - Array of all users
 */
export const getAllUsers = async (): Promise<User[]> => {
  // Simulate async database call with a small delay
  return new Promise((resolve) => {
    setTimeout(() => resolve(users), 100);
  });
};

/**
 * Get a user by their unique ID
 * @param id - The unique identifier of the user
 * @returns Promise<User | null> - The user object or null if not found
 */
export const getUserById = async (id: string): Promise<User | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = users.find(user => user.id === id);
      resolve(user || null);
    }, 100);
  });
};

/**
 * Get all books from the database
 * @returns Promise<Book[]> - Array of all books
 */
export const getAllBooks = async (): Promise<Book[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(books), 100);
  });
};

/**
 * Get a book by its unique ID
 * @param id - The unique identifier of the book
 * @returns Promise<Book | null> - The book object or null if not found
 */
export const getBookById = async (id: string): Promise<Book | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const book = books.find(book => book.id === id);
      resolve(book || null);
    }, 100);
  });
};

/**
 * Create a new user in the database
 * @param userData - Object containing user data (without ID)
 * @returns Promise<User> - The newly created user with generated ID
 */
export const createUser = async (userData: Omit<User, 'id'>): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Generate a simple ID (in real app, this would be handled by the database)
      const newId = (users.length + 1).toString();
      const newUser: User = {
        id: newId,
        ...userData
      };
      
      // Add to our mock database
      users.push(newUser);
      resolve(newUser);
    }, 100);
  });
};

/**
 * Create a new book in the database
 * @param bookData - Object containing book data (without ID)
 * @returns Promise<Book> - The newly created book with generated ID
 */
export const createBook = async (bookData: Omit<Book, 'id'>): Promise<Book> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Generate a simple ID (in real app, this would be handled by the database)
      const newId = (books.length + 1).toString();
      const newBook: Book = {
        id: newId,
        ...bookData
      };
      
      // Add to our mock database
      books.push(newBook);
      resolve(newBook);
    }, 100);
  });
};
