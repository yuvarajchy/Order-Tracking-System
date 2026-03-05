export interface OrderByIdStateType {
  listOrderByIdLoading: boolean;
  ordersListById: OrderByIdDataType;
}

export interface OrderByIdDataType {
  order: Orders; // single order object
  items?: OrderItem[];
  tracking?: OrderTracking[];
}

export interface Orders {
  customer_district: string;
  id: number;
  order_number: string;
  user_id?: number;
  customer_phone: string;
  customer_name: string;
  customer_email: string;
  customer_address: string;
  shipping_method: string,
  shipping_carrier: string,
  estimated_delivery: string,
  total_amount: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_name: string;
  sku: string;
  quantity: number;
  price: number;
}

export interface OrderTracking {
  id: number;
  order_id: number;
  status: string;
  description: string;
  location?: string;
  updated_by?: number;
  created_at: string;
}