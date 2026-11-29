import { Component, OnDestroy, computed, signal } from '@angular/core';

// ====== EDIT YOUR DETAILS HERE ======
const WEDDING = {
  bride: 'Bride Name',
  groom: 'Groom Name',
  date: '2027-02-14T10:30:00+05:30', // ISO format with timezone
  message: 'Together with our families, we invite you to celebrate our wedding.',
  venueName: 'Venue Name',
  venueAddress: 'Street, City, State',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Venue+Name+City',
  whatsapp: '919999999999', // country code + number, no + or spaces
  events: [
    { name: 'Engagement', when: 'Saturday, 13 Feb, 6:00 PM' },
    { name: 'Wedding', when: 'Sunday, 14 Feb, 10:30 AM' },
    { name: 'Reception', when: 'Sunday, 14 Feb, 7:00 PM' },
  ],
};
// ====================================

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main>
      <section class="hero">
        <p class="invite">{{ w.message }}</p>
        <h1>
          <span>{{ w.bride }}</span>
          <i>and</i>
          <span>{{ w.groom }}</span>
        </h1>
        <p class="date">{{ dateText }}</p>

        @if (left().done) {
          <p class="today">Today is the day.</p>
        } @else {
          <div class="count" role="timer" aria-label="Time left until the wedding">
            <div><b>{{ left().days }}</b><small>days</small></div>
            <div><b>{{ left().hours }}</b><small>hours</small></div>
            <div><b>{{ left().minutes }}</b><small>minutes</small></div>
            <div><b>{{ left().seconds }}</b><small>seconds</small></div>
          </div>
        }
      </section>

      <section class="info">
        <div>
          <h2>Venue</h2>
          <p>{{ w.venueName }}<br />{{ w.venueAddress }}</p>
          <a class="btn ghost" [href]="w.mapUrl" target="_blank" rel="noopener">Open in Google Maps</a>
        </div>
        <div>
          <h2>Celebrations</h2>
          <ul>
            @for (e of w.events; track e.name) {
              <li><strong>{{ e.name }}</strong><span>{{ e.when }}</span></li>
            }
          </ul>
        </div>
      </section>

      <section class="rsvp">
        <h2>Will you join us?</h2>
        <p>Send us a quick message on WhatsApp so we can plan for you.</p>
        <a class="btn" [href]="rsvpUrl" target="_blank" rel="noopener">Reply on WhatsApp</a>
      </section>

      <footer>{{ w.bride }} and {{ w.groom }}</footer>
    </main>
  `,
})
export class InvitationComponent implements OnDestroy {
  readonly w = WEDDING;

  private readonly target = new Date(WEDDING.date).getTime();
  private readonly now = signal(Date.now());
  private readonly timer = setInterval(() => this.now.set(Date.now()), 1000);

  readonly left = computed(() => {
    const diff = Math.max(0, this.target - this.now());
    const s = Math.floor(diff / 1000);
    return {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
      done: diff === 0,
    };
  });

  readonly dateText = new Date(WEDDING.date).toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  readonly rsvpUrl =
    'https://wa.me/' + WEDDING.whatsapp + '?text=' +
    encodeURIComponent('Hi, we are happy to join ' + WEDDING.bride + ' and ' + WEDDING.groom + "'s wedding.");

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }
}
