import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, CONTACT_TOPICS, LOCATIONS } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

interface ContactForm {
  readonly topic: string;
  readonly name: string;
  readonly email: string;
  readonly message: string;
}

const EMPTY: ContactForm = { topic: '', name: '', email: '', message: '' };
const OTHER = 'Something else';

/** One line under each topic, so a family can tell them apart. */
const TOPIC_NOTES: Readonly<Record<string, string>> = {
  Candidacy: 'Whether the programme may suit your child. Qualified medical professionals decide.',
  Locations: 'Where the programme is available, and which clinic may suit your child.',
  Preparation: 'Travel, what to bring, and what happens before treatment.',
  Dubai: 'The programme in Dubai and how to register for news of it.',
  [OTHER]: 'Anything not listed here.',
};

const STATUS_WORDS: Readonly<Record<string, string>> = {
  active: 'Open',
  coming: 'Coming',
  partner: 'Partner clinic',
};

function emailProblem(value: string): string | null {
  const v = value.trim();
  if (!v) return 'Enter your email address, so we can reply to you.';
  if (!v.includes('@')) {
    return 'This email address needs an “@”, as in name@example.com. Check it and try again.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
    return 'This email address is missing its ending, such as “.com”. Check it and try again.';
  }
  return null;
}

/**
 * Contact: a short message to the programme team, client-side only.
 *
 * There is no backend (open decision D19): `send()` sends nothing. The
 * mailto link is the working route until a provider is wired in there.
 */
@Component({
  selector: 'app-contact-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.css',
})
export class ContactPage {
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly summary = viewChild<ElementRef<HTMLElement>>('summary');
  private readonly doneHeading = viewChild<ElementRef<HTMLElement>>('doneHeading');

  protected readonly contact = CONTACT;
  protected readonly locations = LOCATIONS;
  protected readonly statusWords = STATUS_WORDS;
  protected readonly topics = [...CONTACT_TOPICS, OTHER].map((name) => ({
    name,
    note: TOPIC_NOTES[name] ?? '',
  }));

  protected readonly form = signal<ContactForm>(EMPTY);
  protected readonly attempted = signal(false);
  protected readonly sent = signal(false);

  protected readonly errors = computed(() => {
    if (!this.attempted()) return [];
    const f = this.form();
    const email = emailProblem(f.email);
    return [
      !f.topic && { id: 'ct-topic-0', message: 'Choose what your message is about.' },
      !f.name.trim() && {
        id: 'ct-name',
        message: 'Enter your name, so we know who to reply to.',
      },
      email && { id: 'ct-email', message: email },
      !f.message.trim() && {
        id: 'ct-message',
        message: 'Write your message. A few lines are enough; we will ask if we need more.',
      },
    ].filter((e): e is { id: string; message: string } => !!e);
  });
  private readonly errorById = computed(
    () => new Map(this.errors().map((e) => [e.id, e.message] as const)),
  );

  /** The same message, ready for the family's own email app. */
  protected readonly mailto = computed(() => {
    const f = this.form();
    const subject = f.topic ? `${f.topic}: a question for the programme team` : 'A question';
    const body = f.message.trim() ? `${f.message.trim()}\n\n${f.name.trim()}` : '';
    const query = [`subject=${encodeURIComponent(subject)}`];
    if (body) query.push(`body=${encodeURIComponent(body)}`);
    return `mailto:${CONTACT.email}?${query.join('&')}`;
  });

  protected err(id: string): string | undefined {
    return this.errorById().get(id);
  }

  protected describedBy(id: string, help = false): string | null {
    const ids = [help ? `${id}-help` : '', this.err(id) ? `${id}-err` : ''].filter(Boolean);
    return ids.length ? ids.join(' ') : null;
  }

  protected set<K extends keyof ContactForm>(key: K, value: ContactForm[K]): void {
    this.form.update((f) => ({ ...f, [key]: value }));
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  protected jump(event: Event, id: string): void {
    event.preventDefault();
    this.host.nativeElement.querySelector<HTMLElement>(`#${id}`)?.focus();
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.attempted.set(true);
    if (this.errors().length) {
      this.focusLater(() => this.summary()?.nativeElement);
      return;
    }
    this.send();
  }

  /** The provider seam. D19: nothing is sent; wire the provider in here. */
  private send(): void {
    this.sent.set(true);
    this.focusLater(() => this.doneHeading()?.nativeElement);
  }

  protected startAgain(): void {
    this.form.set(EMPTY);
    this.attempted.set(false);
    this.sent.set(false);
  }

  private focusLater(target: () => HTMLElement | undefined): void {
    afterNextRender(() => target()?.focus(), { injector: this.injector });
  }
}
