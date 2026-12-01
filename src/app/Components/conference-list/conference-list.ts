import { Component, inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { Conference } from '../../Models/conference';
import { ConferenceDetail } from '../conferenceList/conference-detail/conference-detail';
import { ConfService } from '../../Service/conf-service';

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, UpperCasePipe, NgClass, ConferenceDetail],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
searchTerm='';
service=inject(ConfService);
conferences: Conference[] = this.service.listConfs;

 today = new Date();

  conferenceSelectionnee: Conference | null = null;

  selectionner(conference: Conference): void {
    this.conferenceSelectionnee = this.conferenceActuelle(conference);
  }

  inscrire(conference: Conference): void {
    if (this.placesRestantes(conference) <= 0) {
      return;
    }

    this.conferences = this.conferences.map((c) =>
      c.id === conference.id ? { ...c, nbParticipants: c.nbParticipants + 1 } : c,
    );

    if (this.conferenceSelectionnee?.id === conference.id) {
      this.conferenceSelectionnee = this.conferenceActuelle(conference);
    }
  }

  placesRestantes(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  private conferenceActuelle(conference: Conference): Conference {
    return this.conferences.find((c) => c.id === conference.id) ?? conference;
  }
}
