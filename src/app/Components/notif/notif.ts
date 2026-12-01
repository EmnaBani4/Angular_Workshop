import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-notif',
  imports: [],
  templateUrl: './notif.html',
  styleUrl: './notif.css',
})
export class Notif {
  afficherNotifications = false;
  notifList = signal([
    {id: 1,msg:"Une nouvelle conférence est disponible."},
    {id: 2,msg:"Sami vous a envoyé une invitation."}
  ])
}
