import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-friends-list',
  imports: [FormsModule],
  templateUrl: './friends-list.html',
  styleUrl: './friends-list.css',
})
export class FriendsList {
  Friends = [
    {"name": 'Sami' , "email":'sami@esprit.tn'},
    {"name": 'emna' , "email":'emna@esprit.tn'},
    {"name": 'oussema' , "email":'oussema@esprit.tn'}
  ]
}
