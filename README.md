# Next.js Frontend Application

This repository contains the Next.js frontend application, built to interact with a separate Java Spring Boot backend API.

## Prerequisites

Before running the frontend, ensure you have the following installed:

Node.js & npm (or yarn/pnpm): We recommend using the latest LTS version of Node.js.

Git: For cloning the repository.

Backend Running: The corresponding Java Spring Boot backend must be running and accessible for this application to function correctly.

## Authentication Setup (Clerk)

This application uses Clerk for user authentication. You will need to set up your own Clerk application and retrieve the necessary API keys.

Create a Clerk Account: If you don't have one, sign up for a free Clerk account.

Create an Application/Project: Log in to your Clerk dashboard and create a new application or project.

Retrieve API Keys: Navigate to the API Keys or Settings section of your new application. You will need two specific keys for the Next.js application:

Public Frontend API Key (NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)

Secret Backend API Key (CLERK_SECRET_KEY)

Configure Environment Variables: Proceed to the next section to configure these keys locally.

## Environment Variables

Create a file named .env.local in the root directory of this project and populate it with your Clerk keys and the URL for your backend API.

Replace the placeholder values (YOUR_..._HERE) with your actual keys and configuration.

# Clerk Authentication Key
# Get these from your Clerk Dashboard (Required)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=YOUR_CLERK_PUBLIC_FRONTEND_KEY_HERE  

CLERK_SECRET_KEY=YOUR_CLERK_SECRET_BACKEND_KEY_HERE

## Installation and Running

Follow these steps to get the frontend application running on your local machine:

Install Dependencies:

`npm install`


Run the Development Server:

`npm run dev`


The application should now be running locally. Open http://localhost:3000 in your browser to view it.