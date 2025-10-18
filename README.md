# E-Commerce Store

A modern, responsive e-commerce web application built with Next.js, TypeScript, and Material-UI. This application demonstrates a complete shopping experience with product browsing, detailed product views, and cart management using the DummyJSON API.

## 🚀 Features

### Core Functionality
- **Product Listing**: Browse products with search functionality
- **Product Details**: Detailed product views with image gallery and reviews
- **Shopping Cart**: Add, remove, and modify items with persistent storage
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### Technical Features
- **Server-Side Rendering**: Built with Next.js App Router
- **Type Safety**: Full TypeScript implementation
- **State Management**: React Context with localStorage persistence
- **Modern UI**: Material-UI components with custom theming
- **Image Optimization**: Next.js Image component for optimized loading
- **API Integration**: DummyJSON API for product data

## 🛠️ Technology Stack

- **Frontend Framework**: Next.js 15.5.6 with App Router
- **Language**: TypeScript
- **UI Library**: Material-UI (MUI) v7.3.4
- **Styling**: Material-UI + Tailwind CSS
- **State Management**: React Context API + TanStack Query (React Query)
- **Data Fetching**: TanStack Query v5 with intelligent caching
- **Data Persistence**: localStorage
- **API**: DummyJSON (https://dummyjson.com)
- **Image Handling**: Next.js Image component
- **Dev Tools**: React Query DevTools for debugging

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

## 🎨 UI/UX Design

### Material-UI Theme
- Custom color palette with primary blue theme
- Consistent typography using Geist Sans font
- Responsive breakpoints for all device sizes
- Hover effects and smooth transitions

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface elements
- Optimized images for different screen sizes

## 🔄 API Integration with React Query

The application uses **TanStack Query (React Query)** for efficient data fetching and state management:

### API Endpoints
- **Products Endpoint**: `https://dummyjson.com/products`
- **Product Details**: `https://dummyjson.com/products/{id}`
- **Search**: `https://dummyjson.com/products/search?q={query}`

### React Query Features
- **Intelligent Caching**: 5-10 minute stale times for optimal performance
- **Background Updates**: Fresh data without loading states
- **Request Deduplication**: Multiple same requests = single API call
- **Automatic Retries**: 3 retry attempts with exponential backoff
- **DevTools Integration**: Debug queries and cache in development

### Custom Hooks
```typescript
// Product listing with pagination
const { data, isLoading, error } = useProductsByPage(page, pageSize);

// Individual product details
const { data: product } = useProduct(productId);

// Search functionality
const { data: searchResults } = useSearchProducts(query);
```

### Query Keys Structure
```typescript
productKeys = {
  all: ['products'],
  lists: () => ['products', 'list'],
  list: (page, pageSize) => ['products', 'list', page, pageSize],
  details: () => ['products', 'detail'],
  detail: (id) => ['products', 'detail', id],
  search: (query) => ['products', 'search', query],
}
```

### Error Handling
- Comprehensive error boundaries with React Query
- User-friendly error messages
- Automatic retry logic with exponential backoff
- Graceful fallbacks for missing data

## 🧪 Development Decisions & Trade-offs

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

## 🚀 Production Deployment

### Build the Application
```bash
npm run build
npm run start
```

### Environment Considerations
- Configure image domains in `next.config.js` for production
- Set up proper error tracking and monitoring
- Consider implementing server-side caching for API calls
- Add proper SEO meta tags and structured data

## 🔮 Future Enhancements

### Immediate Improvements
- User authentication and user-specific carts
- Wishlist functionality
- Product filtering and sorting options
- Checkout process with payment integration

### Advanced Features
- Product recommendations
- User reviews and ratings system
- Inventory management
- Order history and tracking
- Multi-language support

### Technical Improvements
- Server-side API integration with database
- Image upload and management system
- Progressive Web App (PWA) features
- Advanced caching strategies
- Query mutations for optimistic updates
- Infinite scroll with React Query

## 🐛 Known Limitations

1. **Cart Persistence**: Cart data is stored in localStorage and will be lost if browser data is cleared
2. **API Dependency**: Application relies on external DummyJSON API availability
3. **No Authentication**: No user accounts or personalized experiences
4. **Limited Search**: Search functionality is basic and depends on API capabilities
5. **No Real Checkout**: Checkout process is simulated and doesn't process actual payments

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

If you have any questions or need help with the project, please feel free to reach out or open an issue in the repository.
