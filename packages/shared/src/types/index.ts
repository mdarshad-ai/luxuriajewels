// Shopify Storefront API Types
export interface Money {
  amount: string;
  currencyCode: string;
}

export interface Image {
  id: string;
  url: string;
  altText?: string;
  width?: number;
  height?: number;
}

export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable?: number;
  price: Money;
  compareAtPrice?: Money;
  selectedOptions: SelectedOption[];
  image?: Image;
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  handle: string;
  availableForSale: boolean;
  vendor: string;
  productType: string;
  tags: string[];
  images: Image[];
  variants: ProductVariant[];
  priceRange: {
    minVariantPrice: Money;
    maxVariantPrice: Money;
  };
  compareAtPriceRange: {
    minVariantPrice: Money;
    maxVariantPrice: Money;
  };
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  handle: string;
  image?: Image;
  products: Product[];
}

export interface CartLine {
  id: string;
  quantity: number;
  merchandise: ProductVariant;
  attributes: Array<{
    key: string;
    value: string;
  }>;
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  lines: CartLine[];
  cost: {
    totalAmount: Money;
    subtotalAmount: Money;
    totalTaxAmount?: Money;
    totalDutyAmount?: Money;
  };
  attributes: Array<{
    key: string;
    value: string;
  }>;
  buyerIdentity?: {
    email?: string;
    phone?: string;
    customer?: {
      id: string;
    };
    countryCode?: string;
  };
}

export interface Customer {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  acceptsMarketing: boolean;
  addresses: CustomerAddress[];
  defaultAddress?: CustomerAddress;
}

export interface CustomerAddress {
  id: string;
  firstName?: string;
  lastName?: string;
  company?: string;
  address1?: string;
  address2?: string;
  city?: string;
  province?: string;
  country?: string;
  zip?: string;
  phone?: string;
}

// App-specific types
export interface NavigationItem {
  title: string;
  href: string;
  children?: NavigationItem[];
}

export interface SEOData {
  title: string;
  description: string;
  image?: string;
  url?: string;
}

export interface PaginationInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string;
  endCursor?: string;
}

export interface PageInfo extends PaginationInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string;
  endCursor?: string;
}

// API Response types
export interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{
    message: string;
    locations?: Array<{
      line: number;
      column: number;
    }>;
    path?: string[];
  }>;
}

export interface Connection<T> {
  edges: Array<{
    node: T;
    cursor: string;
  }>;
  pageInfo: PageInfo;
}
