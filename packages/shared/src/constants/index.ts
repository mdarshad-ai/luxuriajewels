// App constants
export const APP_NAME = "LuxuriaJewels";
export const APP_DESCRIPTION = "Luxury jewelry for the discerning customer";

// API constants
export const SHOPIFY_API_VERSION = "2023-10";
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 250;

// Routes
export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  COLLECTIONS: "/collections",
  CART: "/cart",
  CHECKOUT: "/checkout",
  ACCOUNT: "/account",
  LOGIN: "/login",
  REGISTER: "/register",
  SEARCH: "/search",
} as const;

// Navigation items
export const NAVIGATION_ITEMS = [
  {
    title: "Home",
    href: ROUTES.HOME,
  },
  {
    title: "Collections",
    href: ROUTES.COLLECTIONS,
    children: [
      { title: "Rings", href: "/collections/rings" },
      { title: "Necklaces", href: "/collections/necklaces" },
      { title: "Earrings", href: "/collections/earrings" },
      { title: "Bracelets", href: "/collections/bracelets" },
    ],
  },
  {
    title: "Products",
    href: ROUTES.PRODUCTS,
  },
] as const;

// Currency codes
export const SUPPORTED_CURRENCIES = [
  "USD",
  "EUR",
  "GBP",
  "CAD",
  "AUD",
] as const;

// Countries
export const SUPPORTED_COUNTRIES = [
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "GB", name: "United Kingdom" },
  { code: "AU", name: "Australia" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
] as const;

// Product types
export const PRODUCT_TYPES = [
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
  "Watches",
  "Pendants",
  "Chains",
] as const;

// Material types
export const MATERIAL_TYPES = [
  "Gold",
  "Silver",
  "Platinum",
  "Diamond",
  "Pearl",
  "Gemstone",
  "Sterling Silver",
  "Rose Gold",
  "White Gold",
  "Yellow Gold",
] as const;

// Sort options
export const SORT_OPTIONS = [
  { value: "best-selling", label: "Best Selling" },
  { value: "title-ascending", label: "A-Z" },
  { value: "title-descending", label: "Z-A" },
  { value: "price-ascending", label: "Price: Low to High" },
  { value: "price-descending", label: "Price: High to Low" },
  { value: "created-descending", label: "Newest" },
  { value: "created-ascending", label: "Oldest" },
] as const;

// Filter options
export const FILTER_OPTIONS = {
  PRICE_RANGES: [
    { min: 0, max: 100, label: "Under $100" },
    { min: 100, max: 500, label: "$100 - $500" },
    { min: 500, max: 1000, label: "$500 - $1,000" },
    { min: 1000, max: 5000, label: "$1,000 - $5,000" },
    { min: 5000, max: Infinity, label: "Over $5,000" },
  ],
  MATERIALS: MATERIAL_TYPES,
  PRODUCT_TYPES: PRODUCT_TYPES,
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection and try again.",
  PRODUCT_NOT_FOUND: "Product not found.",
  COLLECTION_NOT_FOUND: "Collection not found.",
  CART_ERROR: "There was an error updating your cart.",
  CHECKOUT_ERROR: "There was an error processing your checkout.",
  AUTHENTICATION_ERROR: "Please log in to continue.",
  VALIDATION_ERROR: "Please check your input and try again.",
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  ITEM_ADDED_TO_CART: "Item added to cart successfully.",
  ITEM_REMOVED_FROM_CART: "Item removed from cart.",
  CART_UPDATED: "Cart updated successfully.",
  ORDER_PLACED: "Order placed successfully.",
  ACCOUNT_CREATED: "Account created successfully.",
  PROFILE_UPDATED: "Profile updated successfully.",
} as const;

// Local storage keys
export const STORAGE_KEYS = {
  CART_ID: "luxuria-jewels-cart-id",
  CUSTOMER_TOKEN: "luxuria-jewels-customer-token",
  RECENTLY_VIEWED: "luxuria-jewels-recently-viewed",
  WISHLIST: "luxuria-jewels-wishlist",
  PREFERENCES: "luxuria-jewels-preferences",
} as const;

// Breakpoints for responsive design
export const BREAKPOINTS = {
  xs: "0px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

// Animation durations
export const ANIMATION_DURATIONS = {
  fast: "150ms",
  normal: "300ms",
  slow: "500ms",
} as const;
