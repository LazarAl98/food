import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { Food } from 'src/app/models/food.model';
import { CartService } from 'src/app/services/cart.service';
import { FoodService } from 'src/app/services/food.service';

@Component({
  selector: 'app-offers',
  templateUrl: './offers.page.html',
  styleUrls: ['./offers.page.scss'],
})
export class OffersPage implements OnInit {
  offers: Food[] = [];

  constructor(
    private foodService: FoodService,
    private cartService: CartService,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    this.offers = this.foodService.getOffers();
  }

  async addToCartWithOffer(food: Food) {
    // Calculate discounted price
    const discountedPrice = food.price - (food.price * food.discount) / 100;
    console.log('Discounted Price:', discountedPrice);

    // Creating cart item with discounted price
    const cartItem = {
      id: food.id,
      name: food.title,
      price: discountedPrice,
      quantity: 1,
      image: food.image,
    };

    console.log('Cart Item:', cartItem);

    // Add the item to the cart
    this.cartService.addToCart(cartItem);

    const toast = await this.toastController.create({
      message: `${food.title} has been added to the cart!`,
      duration: 2000,
      position: 'top',
      cssClass: 'custom-toast',
    });

    toast.present();
  }
}
