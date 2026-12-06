import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  Injector,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../content/site';
import { PageHeader } from '../../ui/page-header';

type FieldName = 'name' | 'email' | 'phone' | 'country';

const FIELD_ORDER: readonly FieldName[] = ['name', 'email', 'phone', 'country'];

/**
 * Error copy names the problem and the way out, without blame
 * (brand manual, "Web" → "Form fields").
 */
function validate(field: FieldName, raw: string): string | null {
  const value = raw.trim();
  switch (field) {
    case 'name':
      return value ? null : 'Enter your full name, so we know who we are writing to.';
    case 'email': {
      if (!value) {
        return 'Enter your email address. It is how we send you news of the programme in Dubai.';
      }
      const at = value.indexOf('@');
      if (at < 1 || at !== value.lastIndexOf('@') || /\s/.test(value)) {
        return 'This email address needs one “@” between your name and the provider, such as name@example.com. Check it and try again.';
      }
      if (!/^[^@]+@[^@.]+(\.[^@.]+)+$/.test(value)) {
        return 'This email address is missing its ending, such as “.com”. Check it and try again.';
      }
      return null;
    }
    case 'phone':
      if (!value) return null;
      return /^\+?[\d\s().-]{6,20}$/.test(value)
        ? null
        : 'This phone number has characters we cannot use. Use digits, with + for the country code, or leave it empty: the phone number is optional.';
    case 'country':
      return value
        ? null
        : 'Enter the country you live in, so we can send news that applies to you.';
  }
}

/**
 * /dubai: registration for news of the programme in Dubai.
 *
 * Contact details only: no medical fields, and the form says so above the
 * first field. The Dubai status is disputed (open decision D9), so the copy
 * makes no availability claim. There is no backend yet (D19): the form
 * validates on the client and shows the manual's confirmation; nothing is sent.
 */
@Component({
  selector: 'app-dubai-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './dubai.page.html',
  styleUrl: './dubai.page.css',
})
export class DubaiPage {
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly confirmation = viewChild<ElementRef<HTMLElement>>('confirmation');

  protected readonly contact = CONTACT;

  protected readonly values = signal<Record<FieldName, string>>({
    name: '',
    email: '',
    phone: '',
    country: '',
  });

  /** Errors show after the first attempt to register, then update as the family types. */
  protected readonly attempted = signal(false);
  protected readonly registeredEmail = signal<string | null>(null);

  protected readonly errors = computed(() => {
    const v = this.values();
    const out = {} as Record<FieldName, string | null>;
    for (const f of FIELD_ORDER) out[f] = validate(f, v[f]);
    return out;
  });

  protected readonly shown = computed(() =>
    this.attempted() ? this.errors() : { name: null, email: null, phone: null, country: null },
  );

  protected readonly errorCount = computed(
    () => FIELD_ORDER.filter((f) => this.shown()[f] !== null).length,
  );

  protected update(field: FieldName, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.values.update((v) => ({ ...v, [field]: value }));
  }

  protected describedBy(field: FieldName, hasHelp = false): string | null {
    const ids = [
      hasHelp ? `dubai-${field}-help` : '',
      this.shown()[field] ? `dubai-${field}-err` : '',
    ]
      .filter(Boolean)
      .join(' ');
    return ids || null;
  }

  protected submit(event: Event): void {
    event.preventDefault();
    this.attempted.set(true);
    const firstInvalid = FIELD_ORDER.find((f) => this.errors()[f] !== null);

    if (firstInvalid) {
      afterNextRender(
        () => this.host.nativeElement.querySelector<HTMLElement>(`#dubai-${firstInvalid}`)?.focus(),
        { injector: this.injector },
      );
      return;
    }

    // No backend yet (open decision D19): nothing leaves this page.
    this.registeredEmail.set(this.values().email.trim());
    afterNextRender(() => this.confirmation()?.nativeElement.focus(), { injector: this.injector });
  }

  protected startAgain(): void {
    this.values.set({ name: '', email: '', phone: '', country: '' });
    this.attempted.set(false);
    this.registeredEmail.set(null);
    afterNextRender(
      () => this.host.nativeElement.querySelector<HTMLElement>('#dubai-name')?.focus(),
      { injector: this.injector },
    );
  }
}
