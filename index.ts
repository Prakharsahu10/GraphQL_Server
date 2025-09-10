/**
 * Main GraphQL Server Entry Point
 *
 * This file sets up and starts the Apollo GraphQL server with Express.
 * It combines our schema definitions and resolvers to create a fully functional GraphQL API.
 */

import express from "express";
import { ApolloServer } from "apollo-server-express";
import { typeDefs, resolvers } from "./schema";

/**
 * Server Configuration
 *
 * Define the port number for our server.
 * Use environment variable if available, otherwise default to 4000
 */
const PORT = process.env.PORT || 4000;

/**
 * Main Server Setup Function
 *
 * This async function initializes and starts our GraphQL server
 */
async function startServer(): Promise<void> {
  try {
    console.log("🚀 Starting GraphQL Server...");

    /**
     * Create Express Application
     *
     * Express.js is used as the underlying HTTP server framework
     */
    const app = express();

    /**
     * Create Apollo Server Instance
     *
     * Apollo Server is a GraphQL server library that works with Express
     * It handles GraphQL query parsing, validation, and execution
     */
    const server = new ApolloServer({
      typeDefs, // GraphQL schema definitions from schema.ts
      resolvers, // Resolver functions from schema.ts

      /**
       * GraphQL Playground Configuration
       *
       * Enable introspection and GraphQL Studio (Apollo Server v3)
       * This provides a web-based IDE for exploring and testing the API
       */
      introspection: true, // Allow schema introspection

      /**
       * Context Function (Optional)
       *
       * This function runs for every GraphQL request and can be used to:
       * - Add authentication data
       * - Add database connections
       * - Add request-specific data to resolvers
       */
      context: ({ req, res }) => {
        // Log each incoming GraphQL request
        console.log(
          `📥 GraphQL Request: ${
            req.body?.operationName || "Unknown Operation"
          }`
        );

        return {
          // You can add shared data here that will be available in all resolvers
          // For example: user authentication data, database connections, etc.
          req,
          res,
          // Example: user: req.user (if you have authentication middleware)
        };
      },

      /**
       * Format Error Function (Optional)
       *
       * Customize how errors are formatted and logged
       */
      formatError: (error) => {
        // Log the error for debugging
        console.error("❌ GraphQL Error:", error.message);
        console.error("Stack trace:", error.stack);

        // Return formatted error to client
        return {
          message: error.message,
          // In production, you might want to hide sensitive error details
          ...(process.env.NODE_ENV === "development" && {
            locations: error.locations,
            path: error.path,
            extensions: error.extensions,
          }),
        };
      },
    });

    /**
     * Start the Apollo Server
     *
     * This initializes the server and prepares it to handle requests
     */
    await server.start();
    console.log("✅ Apollo Server started successfully");

    /**
     * Apply Apollo GraphQL Middleware to Express
     *
     * This connects Apollo Server to Express and sets up the GraphQL endpoint
     */
    server.applyMiddleware({
      app, // Express application instance
      path: "/graphql", // GraphQL endpoint path (default: /graphql)
    });

    /**
     * Add Basic Express Routes
     *
     * Set up some basic HTTP routes for health checks and information
     */

    // Health check endpoint
    app.get("/health", (req, res) => {
      console.log("🏥 Health check requested");
      res.json({
        status: "OK",
        message: "GraphQL Server is running!",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
      });
    });

    // Root endpoint with server information
    app.get("/", (req, res) => {
      console.log("📋 Server info requested");
      res.json({
        message: "Welcome to the GraphQL Server! 🎉",
        graphqlEndpoint: `http://localhost:${PORT}${server.graphqlPath}`,
        playgroundUrl: `http://localhost:${PORT}${server.graphqlPath}`,
        healthCheck: `http://localhost:${PORT}/health`,
        documentation:
          "Visit the GraphQL Playground to explore the API schema and run queries",
      });
    });

    /**
     * Start the HTTP Server
     *
     * Begin listening for incoming requests on the specified port
     */
    app.listen(PORT, () => {
      console.log("\n🎉 GraphQL Server is now running!");
      console.log("📍 Server Details:");
      console.log(`   • Server URL: http://localhost:${PORT}`);
      console.log(
        `   • GraphQL Endpoint: http://localhost:${PORT}${server.graphqlPath}`
      );
      console.log(
        `   • GraphQL Playground: http://localhost:${PORT}${server.graphqlPath}`
      );
      console.log(`   • Health Check: http://localhost:${PORT}/health`);
      console.log("\n🛠️  Quick Start:");
      console.log("   1. Open GraphQL Playground in your browser");
      console.log("   2. Try running this query:");
      console.log("      query { hello }");
      console.log("   3. Explore the schema documentation in the playground");
      console.log("\n📖 Example Queries:");
      console.log("   • Get all users: query { users { id name email age } }");
      console.log(
        "   • Get all books: query { books { id title author publishedYear genre } }"
      );
      console.log(
        '   • Get user by ID: query { user(id: "1") { id name email age } }'
      );
      console.log("\n🔧 Example Mutations:");
      console.log(
        '   • Create user: mutation { createUser(input: { name: "New User", email: "user@example.com", age: 25 }) { id name email age } }'
      );
      console.log("\n💡 Tips:");
      console.log("   • Use Ctrl+Space in playground for auto-completion");
      console.log(
        '   • Check the "Docs" tab in playground to explore the schema'
      );
      console.log(
        "   • All operations are logged to this console for debugging"
      );
    });
  } catch (error) {
    /**
     * Error Handling
     *
     * If server startup fails, log the error and exit the process
     */
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

/**
 * Graceful Shutdown Handling
 *
 * Handle process termination signals to shut down the server gracefully
 */
process.on("SIGINT", () => {
  console.log("\n🛑 Received SIGINT (Ctrl+C). Shutting down gracefully...");
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("\n🛑 Received SIGTERM. Shutting down gracefully...");
  process.exit(0);
});

/**
 * Start the Server
 *
 * Call the main function to initialize and start the GraphQL server
 */
startServer().catch((error) => {
  console.error("💥 Unhandled error during server startup:", error);
  process.exit(1);
});
