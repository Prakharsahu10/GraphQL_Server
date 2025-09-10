/**
 * GraphQL Schema Definition
 *
 * This file contains the GraphQL type definitions and resolvers for our server.
 * The schema defines the shape of our API and how clients can query and mutate data.
 */

import { gql } from "apollo-server-express";
import {
  getAllUsers,
  getUserById,
  getAllBooks,
  getBookById,
  createUser,
  createBook,
  User,
  Book,
} from "./db";

/**
 * GraphQL Type Definitions
 *
 * This defines the schema using GraphQL Schema Definition Language (SDL).
 * It describes the types, queries, and mutations available in our API.
 */
export const typeDefs = gql`
  """
  User type representing a user in our system
  """
  type User {
    id: ID! # Unique identifier (non-null)
    name: String! # User's full name (non-null)
    email: String! # User's email address (non-null)
    age: Int! # User's age in years (non-null)
  }

  """
  Book type representing a book in our library
  """
  type Book {
    id: ID! # Unique identifier (non-null)
    title: String! # Book title (non-null)
    author: String! # Author name (non-null)
    publishedYear: Int! # Year of publication (non-null)
    genre: String! # Book genre/category (non-null)
  }

  """
  Input type for creating a new user
  All fields are required except the ID (which is auto-generated)
  """
  input CreateUserInput {
    name: String! # Required: User's full name
    email: String! # Required: User's email address
    age: Int! # Required: User's age
  }

  """
  Input type for creating a new book
  All fields are required except the ID (which is auto-generated)
  """
  input CreateBookInput {
    title: String! # Required: Book title
    author: String! # Required: Author name
    publishedYear: Int! # Required: Year of publication
    genre: String! # Required: Book genre
  }

  """
  Query type defines all the read operations available in our API
  These are the entry points for fetching data
  """
  type Query {
    # Get all users in the system
    users: [User!]!

    # Get a specific user by their ID
    user(id: ID!): User

    # Get all books in the library
    books: [Book!]!

    # Get a specific book by its ID
    book(id: ID!): Book

    # A simple hello query for testing
    hello: String!
  }

  """
  Mutation type defines all the write operations available in our API
  These are used for creating, updating, or deleting data
  """
  type Mutation {
    # Create a new user with the provided data
    createUser(input: CreateUserInput!): User!

    # Create a new book with the provided data
    createBook(input: CreateBookInput!): Book!
  }
`;

/**
 * GraphQL Resolvers
 *
 * Resolvers are functions that handle GraphQL operations.
 * They fetch data from our data sources (in this case, our mock database)
 * and return it in the format specified by the schema.
 */
export const resolvers = {
  /**
   * Query Resolvers
   *
   * These functions handle all read operations defined in the Query type
   */
  Query: {
    /**
     * Resolver for the 'users' query
     * @returns Promise<User[]> - Array of all users
     */
    users: async (): Promise<User[]> => {
      console.log("📊 Fetching all users...");
      const allUsers = await getAllUsers();
      console.log(`✅ Retrieved ${allUsers.length} users`);
      return allUsers;
    },

    /**
     * Resolver for the 'user' query
     * @param _ - Parent object (not used in root resolvers)
     * @param args - Arguments passed to the query (contains id)
     * @returns Promise<User | null> - The requested user or null if not found
     */
    user: async (_: any, args: { id: string }): Promise<User | null> => {
      console.log(`🔍 Fetching user with ID: ${args.id}`);
      const user = await getUserById(args.id);
      if (user) {
        console.log(`✅ Found user: ${user.name}`);
      } else {
        console.log(`❌ User with ID ${args.id} not found`);
      }
      return user;
    },

    /**
     * Resolver for the 'books' query
     * @returns Promise<Book[]> - Array of all books
     */
    books: async (): Promise<Book[]> => {
      console.log("📚 Fetching all books...");
      const allBooks = await getAllBooks();
      console.log(`✅ Retrieved ${allBooks.length} books`);
      return allBooks;
    },

    /**
     * Resolver for the 'book' query
     * @param _ - Parent object (not used in root resolvers)
     * @param args - Arguments passed to the query (contains id)
     * @returns Promise<Book | null> - The requested book or null if not found
     */
    book: async (_: any, args: { id: string }): Promise<Book | null> => {
      console.log(`🔍 Fetching book with ID: ${args.id}`);
      const book = await getBookById(args.id);
      if (book) {
        console.log(`✅ Found book: ${book.title}`);
      } else {
        console.log(`❌ Book with ID ${args.id} not found`);
      }
      return book;
    },

    /**
     * Simple hello resolver for testing the GraphQL server
     * @returns string - A greeting message
     */
    hello: (): string => {
      console.log("👋 Hello query called");
      return "Hello from GraphQL Server! 🚀";
    },
  },

  /**
   * Mutation Resolvers
   *
   * These functions handle all write operations defined in the Mutation type
   */
  Mutation: {
    /**
     * Resolver for creating a new user
     * @param _ - Parent object (not used in root resolvers)
     * @param args - Arguments containing the user input data
     * @returns Promise<User> - The newly created user
     */
    createUser: async (
      _: any,
      args: { input: Omit<User, "id"> }
    ): Promise<User> => {
      console.log("➕ Creating new user with data:", args.input);
      try {
        const newUser = await createUser(args.input);
        console.log(
          `✅ Successfully created user: ${newUser.name} (ID: ${newUser.id})`
        );
        return newUser;
      } catch (error) {
        console.error("❌ Error creating user:", error);
        throw new Error("Failed to create user");
      }
    },

    /**
     * Resolver for creating a new book
     * @param _ - Parent object (not used in root resolvers)
     * @param args - Arguments containing the book input data
     * @returns Promise<Book> - The newly created book
     */
    createBook: async (
      _: any,
      args: { input: Omit<Book, "id"> }
    ): Promise<Book> => {
      console.log("➕ Creating new book with data:", args.input);
      try {
        const newBook = await createBook(args.input);
        console.log(
          `✅ Successfully created book: ${newBook.title} (ID: ${newBook.id})`
        );
        return newBook;
      } catch (error) {
        console.error("❌ Error creating book:", error);
        throw new Error("Failed to create book");
      }
    },
  },
};
