export interface OrderStateType {
  listOrderLoading: boolean;
  addOrderLoading: boolean;
  deleteOrderLoading: boolean;
  updateOrderLoading: boolean;
  ordersList: OrderDataType | null;
}

export interface OrderDataType {
  stats: {
    total_last_month: number;
    total_revenue_last_month: number | null;
    pending_status: number;
    delivered_status: number;
  };
  orders: Orders[];
}

export interface OrderStats {
  total_last_month: number;
  total_revenue_last_month: number | null;
  pending_status: number;
  delivered_status: number;
}

export interface Orders {
  id: number;
  order_number: string;
  user_id?: number;
  customer_name: string;
  customer_email: string;
  total_amount: number;
  status: string;
  shipping_method: string,
  shipping_carrier: string,
  estimated_delivery: string,
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
  tracking?: OrderTracking[];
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

// export interface CreateOrderData {
//   customer_name: string;
//   customer_email: string;
//   items: {
//     product_name: string;
//     quantity: number;
//     price: number;
//   }[];
//   total_amount?: number;
// }

// export interface OrderStats {
//   totalOrders: number;
//   pendingOrders: number;
//   completedOrders: number;
//   totalRevenue: number;
// }

// export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';