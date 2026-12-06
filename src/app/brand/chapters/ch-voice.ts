import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Trait {
  readonly name: string;
  readonly means: string;
  readonly not: string;
}

interface Rewrite {
  readonly before: string;
  readonly after: string;
  readonly why: string;
}

/** Chapter 7 of the brand design manual: how Neorgana sounds. */
@Component({
  selector: 'bm-ch-voice',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ch-voice.html',
  styleUrl: './ch-voice.css',
})
export class ChVoice {
  protected readonly traits: readonly Trait[] = [
    {
      name: 'Calm',
      means: 'Short, even sentences. One idea at a time. The reader sets the pace.',
      not: 'Urgency, countdowns, exclamation marks or “act now”.',
    },
    {
      name: 'Precise',
      means: 'Names the step, the route, the clinician, the study. Numbers carry their source.',
      not: 'Jargon for its own sake, or vague words like “advanced” and “cutting-edge”.',
    },
    {
      name: 'Honest',
      means: 'Says what we do not know yet, and that each child’s course is different.',
      not: 'Hedging everything into nothing, or hiding limits in small print.',
    },
    {
      name: 'Explanatory',
      means: 'Explains before it asks. Every stage and every term is made plain first.',
      not: 'Talking down, or skipping the explanation to reach the button sooner.',
    },
    {
      name: 'Welcoming',
      means: 'Questions are welcome. “A real person will read it.”',
      not: 'Familiar or chummy: no “Hey!”, no emoji, no pet names for the child.',
    },
  ];

  protected readonly rewrites: readonly Rewrite[] = [
    {
      before: 'Revolutionary stem cell therapy that helps your child recover!',
      after: 'A protocol built around authentic Dezawa MuseCells®, designed for children.',
      why: 'Names the cells correctly, drops the promise and the exclamation mark.',
    },
    {
      before: 'Hurry: limited spots for our next treatment cycle.',
      after: 'Book a complimentary one-hour consultation. There is no obligation.',
      why: 'No pressure. Says what the step is, how long it takes and what it costs.',
    },
    {
      before: 'Our cells are 100% safe and proven to work.',
      after:
        'Every batch is tracked from lab to clinic, and the clinic confirms before any administration.',
      why: 'Replaces an absolute claim with a step the family can check.',
    },
    {
      before: 'Upload all your documents so we can get started.',
      after:
        'If you like, add your child’s neurological assessments, imaging or therapy summaries. Only the clinical team reads them. Please do not add financial or insurance documents.',
      why: 'Voluntary, says who reads it, and says what not to send.',
    },
    {
      before: 'Emma walked for the first time after treatment!',
      after:
        'A mother from Paris describes her son’s first months after the programme, in her own words.',
      why: 'No child’s name, no outcome as proof. The disclaimer goes beside it.',
    },
    {
      before: 'Sorry, something went wrong. Please try again.',
      after:
        'Your request did not send, so nothing was lost. Check your connection and send it again, or write to contacto@neorgana.com.',
      why: 'Names what happened and the way forward, without blame.',
    },
  ];
}
