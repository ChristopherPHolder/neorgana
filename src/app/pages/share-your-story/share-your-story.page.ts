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
import { CONTACT, OUTCOME_DISCLAIMER } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

interface StoryForm {
  readonly name: string;
  readonly email: string;
  readonly story: string;
  readonly describedAs: string;
  /** Every consent starts unticked, and each is its own box. */
  readonly consents: Readonly<Record<ConsentId, boolean>>;
}

type ConsentId =
  | 'publish'
  | 'childName'
  | 'guardian'
  | 'processing'
  | 'contact'
  | 'useSite'
  | 'useSocial'
  | 'useTranslation';

interface Consent {
  readonly id: ConsentId;
  readonly text: string;
  readonly required: boolean;
  readonly error?: string;
}

/*
 * The consents, as separate plain statements (brand manual, "Web" → "Form
 * fields"): never a single "I agree to the terms", never pre-ticked.
 */
const CONSENTS: readonly Consent[] = [
  {
    id: 'publish',
    text: 'I understand nothing is published automatically. Neorgana® will ask for my written permission before anything is published.',
    required: true,
    error:
      'Tick this box to confirm you understand nothing is published without your written permission. If you have a question about it, write to us first.',
  },
  {
    id: 'childName',
    text: "I understand my child's name will never be published.",
    required: true,
    error: "Tick this box to confirm you understand your child's name is never published.",
  },
  {
    id: 'guardian',
    text: "I am my child's parent or legal guardian.",
    required: true,
    error:
      "Tick this box to confirm you are your child's parent or legal guardian. If you are not, you are welcome to write to us instead.",
  },
  {
    id: 'processing',
    text: 'I agree to Neorgana® keeping my story and contact details so a member of the team can read it and ask for my permission, as the privacy policy describes.',
    required: true,
    error:
      'We need your agreement to keep your story while we read it. Tick the box to send it, or write to us first if you have questions.',
  },
  {
    id: 'contact',
    text: 'You may also contact me with questions about my experience.',
    required: false,
  },
];

/*
 * Where a story may appear, one unticked box per use (research §4.2 and
 * §6.7, rule 14). A preference only: nothing is published until the family
 * gives written permission, and they can change these then.
 */
const USES: readonly { readonly id: ConsentId; readonly text: string }[] = [
  { id: 'useSite', text: 'On this website' },
  { id: 'useSocial', text: "On Neorgana's social media" },
  { id: 'useTranslation', text: 'Translated into Spanish or Arabic' },
];

const EMPTY: StoryForm = {
  name: '',
  email: '',
  story: '',
  describedAs: '',
  consents: {
    publish: false,
    childName: false,
    guardian: false,
    processing: false,
    contact: false,
    useSite: false,
    useSocial: false,
    useTranslation: false,
  },
};

function emailProblem(value: string): string | null {
  const v = value.trim();
  if (!v) return 'Enter your email address, so we can ask for your written permission.';
  if (!v.includes('@')) {
    return 'This email address needs an “@”, as in name@example.com. Check it and try again.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
    return 'This email address is missing its ending, such as “.com”. Check it and try again.';
  }
  return null;
}

/**
 * Share your story: consent first, client-side only.
 *
 * There is no backend (open decision D19): `send()` sends nothing and
 * nothing is stored. Wire the provider in there; the rest of the page needs
 * no change.
 */
@Component({
  selector: 'app-share-your-story-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader],
  templateUrl: './share-your-story.page.html',
  styleUrl: './share-your-story.page.css',
})
export class ShareYourStoryPage {
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly summary = viewChild<ElementRef<HTMLElement>>('summary');
  private readonly doneHeading = viewChild<ElementRef<HTMLElement>>('doneHeading');

  protected readonly contact = CONTACT;
  protected readonly disclaimer = OUTCOME_DISCLAIMER;
  protected readonly consentList = CONSENTS;
  protected readonly uses = USES;

  protected readonly form = signal<StoryForm>(EMPTY);
  protected readonly attempted = signal(false);
  protected readonly sent = signal(false);

  protected readonly errors = computed(() => {
    if (!this.attempted()) return [];
    const f = this.form();
    const email = emailProblem(f.email);
    const list: { id: string; message: string }[] = [];
    if (!f.name.trim()) {
      list.push({ id: 'st-name', message: 'Enter your name, so we know who wrote the story.' });
    }
    if (email) list.push({ id: 'st-email', message: email });
    if (!f.story.trim()) {
      list.push({
        id: 'st-story',
        message: 'Write your story in your own words. A few sentences are enough.',
      });
    }
    for (const c of CONSENTS) {
      if (c.required && !f.consents[c.id]) list.push({ id: `st-c-${c.id}`, message: c.error! });
    }
    return list;
  });
  private readonly errorById = computed(
    () => new Map(this.errors().map((e) => [e.id, e.message] as const)),
  );

  protected err(id: string): string | undefined {
    return this.errorById().get(id);
  }

  protected describedBy(id: string, help = false): string | null {
    const ids = [help ? `${id}-help` : '', this.err(id) ? `${id}-err` : ''].filter(Boolean);
    return ids.length ? ids.join(' ') : null;
  }

  protected set<K extends Exclude<keyof StoryForm, 'consents'>>(key: K, value: string): void {
    this.form.update((f) => ({ ...f, [key]: value }));
  }

  protected setConsent(id: ConsentId, event: Event): void {
    const on = (event.target as HTMLInputElement).checked;
    this.form.update((f) => ({ ...f, consents: { ...f.consents, [id]: on } }));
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

  /** The provider seam. D19: nothing is sent or stored; wire the provider in here. */
  private send(): void {
    this.sent.set(true);
    this.focusLater(() => this.doneHeading()?.nativeElement);
  }

  private focusLater(target: () => HTMLElement | undefined): void {
    afterNextRender(() => target()?.focus(), { injector: this.injector });
  }
}
