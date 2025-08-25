import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private items$ = new BehaviorSubject<CartItem[]>([]);
  private orders: any[] = [];

  getCart() {
    return this.items$.asObservable();
  }

  addToCart(newItem: CartItem) {
    this.items$.next([...this.items$.getValue(), newItem]);
  }

  removeItem(id: number) {
    this.items$.next(this.items$.getValue().filter((item) => item.id !== id));
  }

  changeQty(quantity: number, id: number) {
    const items = this.items$.getValue();
    const index = items.findIndex((item) => item.id === id);
    items[index].quantity += quantity;
    this.items$.next(items);
  }

  getTotalAmount() {
    return this.items$.pipe(
      map((items) => {
        let total = 0;
        items.forEach((item) => {
          total += item.quantity * item.price;
        });

        return total;
      })
    );
  }

  clearCart() {
    this.items$.next([]);
  }

  // Save order when placed
  saveOrder(cartItems: CartItem[], totalAmount: number) {
    const order = {
      id: new Date().getTime(), // Unique order ID based on timestamp
      date: new Date().toLocaleString(),
      items: cartItems,
      totalAmount: totalAmount,
    };
    this.orders.push(order); // Add the order to the orders array
  }

  // Retrieve all orders
  getOrders() {
    return this.orders;
  }
}
