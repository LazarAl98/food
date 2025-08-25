import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-searchbar',
  templateUrl: './searchbar.component.html',
  styleUrls: ['./searchbar.component.scss'],
})
export class SearchbarComponent {
  @Output() searchTextChanged = new EventEmitter<string>();

  onSearch(event: any) {
    const searchText = event.target.value;
    console.log('Search text emitted:', searchText);
    this.searchTextChanged.emit(searchText);
  }

  constructor() {}
}
