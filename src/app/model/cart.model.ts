export interface CartItemToProduct {
  cartItemId: number;
  cartId: number;
  productId: number;
  title: string;
  category?: string;
  price: number;
  quantity: number;
  totalPrice: number;
  thumbnail?: string;
}

export interface AddCartDto {
  userId?: number;    // optional if backend reads from JWT
  cartId?: number;    // optional, NOT required (backend will find/create)
  productId: number;
  quantity: number;
}
