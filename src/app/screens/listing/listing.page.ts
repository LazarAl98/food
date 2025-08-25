import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Category } from 'src/app/models/category.model';
import { Food } from 'src/app/models/food.model';
import { FoodService } from 'src/app/services/food.service';

@Component({
  selector: 'app-listing',
  templateUrl: './listing.page.html',
  styleUrls: ['./listing.page.scss'],
})
export class ListingPage implements OnInit {
  categories: Category[] = [];
  foods: Food[] = [];
  allFoods: Food[] = [];
  searchText: string = '';

  constructor(private foodService: FoodService, private router: Router) {}

  ngOnInit() {
    this.getCategories();
    this.allFoods = this.foodService.getFoods();
    this.foods = this.allFoods;
  }

  getCategories() {
    this.categories = [
      {
        id: 1,
        label: 'All',
        image: 'assets/images/icons/all.png',
        active: true,
      },
      {
        id: 2,
        label: 'Burger',
        image: 'assets/images/icons/burger.png',
        active: false,
      },
      {
        id: 3,
        label: 'Bbq',
        image: 'assets/images/icons/bbq.png',
        active: false,
      },
      {
        id: 4,
        label: 'Pizza',
        image: 'assets/images/icons/pizza.png',
        active: false,
      },
    ];
  }

  selectCategory(category: Category) {
    this.categories.forEach((cat) => (cat.active = false));
    category.active = true;
    this.filterFoods();
  }

  onSearchTextChanged(searchText: string) {
    console.log('Search text:', searchText);
    this.searchText = searchText.toLowerCase();
    this.filterFoods();
  }

  filterFoods() {
    const activeCategory = this.categories.find((cat) => cat.active)?.label;

    this.foods = this.allFoods.filter((food) => {
      const matchesCategory =
        activeCategory === 'All' || food.category === activeCategory;
      const matchesSearch = food.title.toLowerCase().includes(this.searchText);
      return matchesCategory && matchesSearch;
    });
  }

  // if (category.label === 'All') {
  //   this.foods = this.allFoods;
  // } else {
  //   this.foods = this.allFoods.filter(
  //     (food) => food.category === category.label
  //   );
  // }

  goToDetailPage(id: number) {
    this.router.navigate(['detail', id]);
  }
}
