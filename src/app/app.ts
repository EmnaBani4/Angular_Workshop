import { Component, signal } from '@angular/core';
import { Header } from './Components/header/header';
import { Navbar } from './Components/navbar/navbar';
import { Notif } from './Components/notif/notif';
import { Profile } from './Components/profile/profile';
import { Footer } from './Components/footer/footer';
import { FriendsList } from './Components/friends-list/friends-list';
import { ConferenceList } from './Components/conference-list/conference-list';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Header, Navbar, Notif, Profile, Footer, FriendsList, ConferenceList, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projet');
}
