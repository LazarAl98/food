import { Injectable } from '@angular/core';
import { Food } from '../models/food.model';

@Injectable({
  providedIn: 'root',
})
export class FoodService {
  private foods: Food[] = [
    {
      id: 1,
      title: 'Margherita',
      price: 800,
      image: 'assets/images/margherita.png',
      description: 'Lorem',
      category: 'Pizza',
      offer: '20% off',
      discount: 20,
    },
    {
      id: 2,
      title: 'Carbonara',
      price: 950,
      image: 'assets/images/margherita.png',
      description: 'Lorem',
      category: 'Pizza',
    },
    {
      id: 3,
      title: 'Chicken',
      price: 1100,
      image: 'assets/images/chicken.png',
      description: 'Lorem',
      category: 'Bbq',
      offer: '15 Off',
      discount: 15,
    },
    {
      id: 4,
      title: 'Triple burger',
      price: 750,
      image: 'assets/images/tripleburger.png',
      description: 'Lorem',
      category: 'Burger',
    },
    {
      id: 5,
      title: 'Carbonara',
      price: 950,
      image: 'assets/images/margherita.png',
      description: 'Lorem',
      category: 'Pizza',
    },
    {
      id: 6,
      title: 'Carbonara',
      price: 950,
      image: 'assets/images/tripleburger.png',
      description: 'Lorem',
      category: 'Pizza',
    },
    {
      id: 7,
      title: 'Carbonara',
      price: 950,
      image: 'assets/images/chicken.png',
      description: 'Lorem',
      category: 'Pizza',
    },
    {
      id: 8,
      title: 'Carbonara',
      price: 950,
      image: 'assets/images/tripleburger.png',
      description: 'Lorem',
      category: 'Pizza',
    },
  ];
  getFoods(): Food[] {
    return [
      {
        id: 1,
        title: 'Margherita',
        price: 800,
        image: 'assets/images/margherita.png',
        description:
          'Margherita pizza is known for its ingredients representing the colours of the Italian flag. These ingredients include red tomato sauce, white mozzarella and fresh green basil. When all of these delicious flavours are combined on a hand-kneaded pizza base, a universally-adored pizza is created.',
        category: 'Pizza',
        offer: '20% off',
        discount: 20,
      },
      {
        id: 2,
        title: 'Vegetariana',
        price: 950,
        image: 'assets/images/vegetariana.png',
        description:
          'Pizza vegetariana consists of a basic pizza dough that is smeared with tomato sauce and topped with mozzarella and a combination of fresh, seasonal vegetables, typically zucchini, eggplants, and peppers, which are almost always pre-cooked.',
        category: 'Pizza',
      },
      {
        id: 3,
        title: 'Chicken Bbq',
        price: 1100,
        image: 'assets/images/chicken.png',
        description:
          'Barbecue chicken consists of chicken parts or entire chickens[1] that are barbecued, grilled or smoked. There are many global and regional preparation techniques and cooking styles. Barbecue chicken is often seasoned or coated in a spice rub, barbecue sauce, or both. Marinades are also used to tenderize the meat and add flavor.',
        category: 'Bbq',
        offer: '15 Off',
        discount: 15,
      },
      {
        id: 4,
        title: 'Triple burger',
        price: 750,
        image: 'assets/images/tripleburger.png',
        description:
          'The Triple Cheeseburger is made up of three 100% pure beef patties with absolutely no fillers, additives or preservatives, simply seasoned with a pinch of salt and pepper and topped with tangy pickles, chopped onions, ketchup, mustard and two slices of melty American cheese.',
        category: 'Burger',
      },
      {
        id: 5,
        title: 'Capricciosa',
        price: 950,
        image: 'assets/images/capricciosa.png',
        description:
          'Capricciosa is made with an ever-changing combination of ingredients which most often include tomatoes, mozzarella, mushrooms, artichokes, ham, olives, and a sliced hard-boiled egg',
        category: 'Pizza',
      },
      {
        id: 6,
        title: 'Quattro Formaggi',
        price: 950,
        image: 'assets/images/quatro.png',
        description:
          'The combination of creamy Mozzarella, tangy Gorgonzola, nutty Parmigiano Reggiano, and velvety Fontina makes every bite an unforgettable experience.',
        category: 'Pizza',
      },
      {
        id: 7,
        title: 'Veggie Burger',
        price: 950,
        image: 'assets/images/veggieburger.png',
        description:
          'A veggie burger or meatless burger is a hamburger made with a patty that does not contain meat, or the patty of such a hamburger. The patty may be made from ingredients like beans (especially soybeans and tofu), nuts, grains, seeds, or fungi such as mushrooms or mycoprotein.',
        category: 'Burger',
      },
      {
        id: 8,
        title: 'Grilled Meat',
        price: 950,
        image: 'assets/images/grilled.png',
        description:
          'ood is cooked on metal grates that are placed over a heat source in order to produce a smoky, charred flavor. Grills can use gas, electricity, charcoal or wood. Meats, poultry, fish and vegetables can all be grilled.',
        category: 'Bbq',
      },
    ];
  }

  getFood(id: number): Food {
    return this.getFoods().find((food) => food.id === id);
  }

  getOffers(): Food[] {
    return this.getFoods().filter((food) => food.offer); // Return only items with offers
  }
}
