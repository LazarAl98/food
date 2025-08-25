import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-order-history',
  templateUrl: './order-history.page.html',
  styleUrls: ['./order-history.page.scss'],
})
export class OrderHistoryPage implements OnInit {
  orders: any[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit() {
    // Retrieve orders from CartService
    this.orders = this.cartService.getOrders();
  }
}
