import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../../../Models/conference';

@Component({
  selector: 'app-conference-detail',
  imports: [DatePipe],
  templateUrl: './conference-detail.html',
  styleUrl: './conference-detail.css',
})

export class ConferenceDetail {
  conference = input<Conference | null>(null);
  inscrire = output<Conference>();

  placesDisponibles(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  demanderInscription(): void {
    const conf = this.conference();
    if (conf && this.placesDisponibles(conf) > 0) {
      this.inscrire.emit(conf);
    }
  }
}
