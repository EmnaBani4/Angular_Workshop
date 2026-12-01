import { Component, inject } from '@angular/core';
import { ConfService } from '../../Service/conf-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

   service = inject(ConfService);
   length =this.service.size();

  links =[
    {name: 'Accueil'},
    {name: 'Profil'},
    {name: 'Conférences'},
    {name: 'Détail'},
    {name: 'Amis'},
    {name: 'Notifications'}
  ]
}
