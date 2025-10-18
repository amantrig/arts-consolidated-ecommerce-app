# E-Commerce Store

A modern, responsive e-commerce web application built with Next.js, TypeScript, and Material-UI. This application demonstrates a complete shopping experience with product browsing, detailed product views, and cart management using the DummyJSON API.

## 🚀 Features

### Core Functionality
- **Product Listing**: Browse products with search functionality
- **Product Details**: Detailed product views with image gallery and reviews
- **Shopping Cart**: Add, remove, and modify items with persistent storage
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 🛠️ Technology Stack

- **Frontend Framework**: Next.js 15.5.6 with App Router
- **Language**: TypeScript
- **UI Library**: Material-UI (MUI) v7.3.4
- **Styling**: Material-UI + Tailwind CSS
- **State Management**: React Context API
- **Data Persistence**: localStorage
- **API**: DummyJSON (https://dummyjson.com)
- **Image Handling**: Next.js Image component

## 📋 Prerequisites

Before running this application, make sure you have the following installed:
- Node.js (v18.17 or later)
- npm (v9 or later) or yarn

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ecommerce-app
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

### 4. Open the Application
Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
ecommerce-app/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── cart/              # Cart page
│   │   ├── products/[id]/     # Dynamic product detail pages
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout with providers
│   │   ├── page.tsx           # Home page
│   │   └── theme.ts           # Material-UI theme configuration
│   ├── components/            # Reusable React components
│   │   ├── Header.tsx         # Navigation header
│   │   └── ProductCard.tsx    # Product card component
│   ├── context/               # React Context providers
│   │   └── CartContext.tsx    # Cart state management
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts          # Product and cart types
│   └── utils/                 # Utility functions
│       └── api.ts            # API functions for DummyJSON
├── public/                    # Static assets
├── package.json              # Dependencies and scripts
└── README.md                 # Project documentation
```

## 🔧 Key Components

### 1. Home Page (`/`)
- Displays a grid of product cards
- Search functionality with debounced input
- Responsive product grid layout
- Loading states and error handling

### 2. Product Details (`/products/[id]`)
- Dynamic routing for individual products
- Image gallery with thumbnail navigation
- Detailed product information
- Add to cart with quantity selection
- Customer reviews display
- Product specifications

### 3. Cart Page (`/cart`)
- View all added products
- Modify quantities or remove items
- Calculate totals with real-time updates
- Persistent cart state across sessions
- Responsive layout for all devices

### 4. Navigation Header
- Site branding and navigation links
- Cart icon with item count badge
- Responsive design with mobile-friendly layout

## 💾 State Management

The application uses React Context API for state management with the following features:

- **Cart State**: Manages cart items, quantities, and totals
- **Persistence**: Automatic localStorage synchronization
- **Actions**: Add, remove, update, and clear cart items
- **Computed Values**: Total items count and total price calculation

## 🔄 API Integration

The application integrates with the DummyJSON API:

- **Products Endpoint**: `https://dummyjson.com/products`
- **Product Details**: `https://dummyjson.com/products/{id}`
- **Search**: `https://dummyjson.com/products/search?q={query}`

### Error Handling
- Network error handling with user-friendly messages
- Loading states for all API calls
- Graceful fallbacks for missing data

## 🧪 Development Decisions & Trade-offs

### Data Fetching Strategy
**Decision**: Used native fetch API with useEffect hooks for data management
**Reasoning**: Simple, straightforward approach using React's built-in patterns without additional dependencies
**Benefits**: 
- No external dependencies for data fetching
- Full control over loading states and error handling
- Easy to understand and maintain
- Lightweight implementation
**Trade-off**: More boilerplate code for loading states, error handling, and manual cache management compared to specialized libraries like TanStack Query

### State Management Choice
**Decision**: Used React Context instead of Redux or Zustand
**Reasoning**: For this application size, Context API provides sufficient functionality without additional complexity
**Trade-off**: May not scale as well for larger applications with complex state interactions

### Styling Approach
**Decision**: Combined Material-UI with Tailwind CSS
**Reasoning**: Material-UI provides comprehensive components while Tailwind offers utility classes for custom styling
**Trade-off**: Slightly larger bundle size but improved development speed

### Data Persistence
**Decision**: localStorage for cart persistence
**Reasoning**: Simple implementation for client-side persistence without backend requirements
**Trade-off**: Data is lost if user clears browser data, not suitable for production without backend integration

### Image Optimization
**Decision**: Next.js Image component with external image optimization
**Reasoning**: Better performance and user experience with lazy loading and responsive images
**Trade-off**: Requires configuration for external image domains

## 🐛 Known Limitations

1. **Cart Persistence**: Cart data is stored in localStorage and will be lost if browser data is cleared
2. **Limited Search**: Search functionality is basic and depends on API capabilities