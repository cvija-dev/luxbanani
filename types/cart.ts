export interface CartLine {
  slug: string;
  quantity: number;
}

export interface OrderLine {
  slug: string;
  name: string;
  brand: string;
  image: string;
  imageAlt: string;
  unitPrice: number;
  quantity: number;
}

export interface DemoOrder {
  orderNumber: string;
  placedAt: string;
  lines: OrderLine[];
  total: number;
  firstName: string;
}
