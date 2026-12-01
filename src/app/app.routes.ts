import { Routes } from '@angular/router';
import { ConferenceList } from './Components/conference-list/conference-list';
import { FriendsList } from './Components/friends-list/friends-list';
import { Profile } from './Components/profile/profile';
import { ErrorPage } from './Components/error-page/error-page';
import { Notif } from './Components/notif/notif';


export const routes: Routes = [
    {path:'conflist', component:ConferenceList},
    {path:'friends',component:FriendsList},
    {path:'notif',component:Notif},
    {path:'profile',component:Profile},
    {path:'**',component:ErrorPage}

];
