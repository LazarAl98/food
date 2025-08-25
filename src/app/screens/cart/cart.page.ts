import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { firstValueFrom, Observable } from 'rxjs';
import { CartItem } from 'src/app/models/cart-item.model';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
})
export class CartPage implements OnInit {
  cartItems$: Observable<CartItem[]>;
  totalAmount$: Observable<number>;

  constructor(
    private cartService: CartService,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  ngOnInit() {
    this.cartItems$ = this.cartService.getCart();
    this.totalAmount$ = this.cartService.getTotalAmount();
  }

  onIncrease(item: CartItem) {
    this.cartService.changeQty(1, item.id);
  }

  onDecrease(item: CartItem) {
    if (item.quantity === 1) this.removeFromCart(item);
    else this.cartService.changeQty(-1, item.id);
  }

  async removeFromCart(item: CartItem) {
    const alert = await this.alertCtrl.create({
      header: 'Remove',
      message: 'Are you sure you want to remove?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.cartService.removeItem(item.id),
        },
        {
          text: 'No',
        },
      ],
    });

    alert.present();
  }

  async placeOrder() {
    try {
      // Get the latest values from the observables
      const cartItems = await firstValueFrom(this.cartItems$);
      const totalAmount = await firstValueFrom(this.totalAmount$);

      // Save the order using the CartService
      this.cartService.saveOrder(cartItems, totalAmount);

      const alert = await this.alertCtrl.create({
        header: 'Order Placed!',
        message: 'Order completed ',
        buttons: [
          {
            text: 'OK',
            handler: () => {
              this.cartService.clearCart();
              this.router.navigate(['/order-history']); // Clear the cart
            },
          },
        ],
      });

      await alert.present();
    } catch (error) {
      console.error('Error placing order:', error);
    }
  }
}
