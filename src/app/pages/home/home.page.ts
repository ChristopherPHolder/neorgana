import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HomeAudience } from './home-audience';
import { HomeAuthenticity } from './home-authenticity';
import { HomeChildren } from './home-children';
import { HomeConsultation } from './home-consultation';
import { HomeCustody } from './home-custody';
import { HomeHero } from './home-hero';
import { HomeLocations } from './home-locations';
import { HomeOversight } from './home-oversight';
import { HomeStages } from './home-stages';
import { HomeStories } from './home-stories';
import { HomeTeam } from './home-team';

/**
 * Home: takes a frightened, sceptical parent from "what is this?" to a booked
 * consultation, in order: who it is for, the four-part case (authenticity,
 * chain of custody, designed for children, oversight), the protocol, the
 * people, the places, family stories with the disclaimer, then the booking.
 *
 * Each section is its own component on a native <section>, so the shared
 * `.section` rules set the space between them and turn tinted ones into sheets.
 */
@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HomeHero,
    HomeAudience,
    HomeAuthenticity,
    HomeCustody,
    HomeChildren,
    HomeOversight,
    HomeStages,
    HomeTeam,
    HomeLocations,
    HomeStories,
    HomeConsultation,
  ],
  template: `
    <section appHomeHero aria-labelledby="home-title"></section>
    <section appHomeAudience class="section" aria-labelledby="home-audience"></section>
    <section appHomeAuthenticity class="section" aria-labelledby="home-authenticity"></section>
    <section appHomeCustody class="section tint" aria-labelledby="home-custody"></section>
    <section appHomeChildren class="section" aria-labelledby="home-children"></section>
    <section appHomeOversight class="section" aria-labelledby="home-oversight"></section>
    <section appHomeStages class="section" aria-labelledby="home-stages"></section>
    <section appHomeTeam class="section" aria-labelledby="home-team"></section>
    <section appHomeLocations class="section tint" aria-labelledby="home-locations"></section>
    <section appHomeStories class="section" aria-labelledby="home-stories"></section>
    <section appHomeConsultation class="section ink" aria-labelledby="home-consultation"></section>
  `,
})
export class HomePage {}
