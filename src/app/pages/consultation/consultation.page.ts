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
import { ACCEPTED_RECORDS, CONDITIONS, CONTACT } from '../../content/site';
import { PageHeader } from '../../ui/page-header';
import {
  ACCEPT,
  AGES,
  type BookingForm,
  EMPTY_BOOKING,
  fileProblem,
  formatSize,
  MAX_FILE_MB,
  MAX_FILES,
  type RecordFile,
  RELATIONSHIPS,
  stepErrors,
  STEPS,
  TIMES,
  TYPES_IN_WORDS,
} from './booking';
import { submitBooking } from './submit-booking';

type Phase = 'form' | 'sending' | 'sent' | 'failed';

/**
 * Book a complimentary consultation: a five-step request, client-side only.
 * Nothing is sent anywhere; see submit-booking.ts (open decision D19).
 */
@Component({
  selector: 'app-consultation-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, RouterLink],
  templateUrl: './consultation.page.html',
  styleUrl: './consultation.page.css',
})
export class ConsultationPage {
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly stepHeading = viewChild<ElementRef<HTMLElement>>('stepHeading');
  private readonly summary = viewChild<ElementRef<HTMLElement>>('summary');
  private readonly doneHeading = viewChild<ElementRef<HTMLElement>>('doneHeading');
  private readonly notSent = viewChild<ElementRef<HTMLElement>>('notSent');
  private readonly fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');

  protected readonly contact = CONTACT;
  protected readonly steps = STEPS;
  protected readonly ages = AGES;
  protected readonly conditions = CONDITIONS;
  protected readonly relationships = RELATIONSHIPS;
  protected readonly times = TIMES;
  protected readonly accepted = ACCEPTED_RECORDS;
  protected readonly accept = ACCEPT;
  protected readonly typesInWords = TYPES_IN_WORDS;
  protected readonly maxFiles = MAX_FILES;
  protected readonly maxFileMb = MAX_FILE_MB;
  protected readonly formatSize = formatSize;

  protected readonly step = signal(0);
  protected readonly phase = signal<Phase>('form');
  protected readonly form = signal<BookingForm>(EMPTY_BOOKING);
  protected readonly records = signal<readonly RecordFile[]>([]);
  protected readonly rejected = signal<readonly string[]>([]);
  protected readonly fileStatus = signal('');
  protected readonly dragging = signal(false);
  /** Steps the family has tried to leave; only these show their errors. */
  private readonly attempted = signal<ReadonlySet<number>>(new Set());
  protected readonly timeZones = signal<readonly string[]>([]);
  private nextId = 1;

  protected readonly errors = computed(() =>
    this.attempted().has(this.step()) ? stepErrors(this.step(), this.form()) : [],
  );
  private readonly errorById = computed(
    () => new Map(this.errors().map((e) => [e.id, e.message] as const)),
  );
  protected readonly isLast = computed(() => this.step() === STEPS.length - 1);

  constructor() {
    afterNextRender(() => {
      const zones =
        typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : [];
      const guess = Intl.DateTimeFormat().resolvedOptions().timeZone;
      this.timeZones.set(zones.length ? zones : guess ? [guess] : []);
      // A suggestion the family can change, not a consent: safe to pre-fill.
      if (guess && !this.form().timeZone) this.set('timeZone', guess);
    });
  }

  protected err(id: string): string | undefined {
    return this.errorById().get(id);
  }

  /** `aria-describedby` for a control: its help text, then its error if any. */
  protected describedBy(id: string, help = false): string | null {
    const ids = [help ? `${id}-help` : '', this.err(id) ? `${id}-err` : ''].filter(Boolean);
    return ids.length ? ids.join(' ') : null;
  }

  protected set<K extends keyof BookingForm>(key: K, value: BookingForm[K]): void {
    this.form.update((f) => ({ ...f, [key]: value }));
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value;
  }

  protected checked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  protected toggleTime(time: string, on: boolean): void {
    const times = this.form().times.filter((t) => t !== time);
    this.set('times', on ? TIMES.filter((t) => t === time || times.includes(t)) : times);
  }

  // ---------- Steps ----------

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.next();
  }

  protected next(): void {
    const step = this.step();
    this.attempted.update((s) => new Set(s).add(step));
    if (stepErrors(step, this.form()).length) {
      this.focusLater(() => this.summary()?.nativeElement);
      return;
    }
    if (this.isLast()) {
      void this.send();
      return;
    }
    this.goTo(step + 1);
  }

  protected back(): void {
    this.goTo(this.step() - 1);
  }

  protected goTo(step: number): void {
    this.step.set(step);
    this.focusLater(() => this.stepHeading()?.nativeElement);
  }

  /** Error summary links: move to the control without touching the URL. */
  protected jump(event: Event, id: string): void {
    event.preventDefault();
    this.host.nativeElement.querySelector<HTMLElement>(`#${id}`)?.focus();
  }

  /** Kept apart from the steps: the provider seam lives in submit-booking.ts. */
  private async send(): Promise<void> {
    this.phase.set('sending');
    const result = await submitBooking({ form: this.form(), records: this.records() }).catch(
      () => ({ ok: false }),
    );
    this.phase.set(result.ok ? 'sent' : 'failed');
    this.focusLater(() => (result.ok ? this.doneHeading() : this.notSent())?.nativeElement);
  }

  protected startAgain(): void {
    this.form.set(EMPTY_BOOKING);
    this.records.set([]);
    this.rejected.set([]);
    this.attempted.set(new Set());
    this.phase.set('form');
    this.goTo(0);
  }

  // ---------- Records ----------

  protected chooseFiles(): void {
    this.fileInput()?.nativeElement.click();
  }

  protected onFiles(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.addFiles(Array.from(input.files ?? []));
    // Clear it so the same file can be chosen again after removing it.
    input.value = '';
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(false);
    this.addFiles(Array.from(event.dataTransfer?.files ?? []));
  }

  protected onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(true);
  }

  private addFiles(files: File[]): void {
    const problems: string[] = [];
    let added = 0;
    for (const file of files) {
      const problem = fileProblem(file, this.records());
      if (problem) {
        problems.push(problem);
        continue;
      }
      this.records.update((r) => [...r, { id: this.nextId++, file }]);
      added++;
    }
    this.rejected.set(problems);
    const count = this.records().length;
    this.fileStatus.set(
      `${added} ${added === 1 ? 'file' : 'files'} added. ${count} in your list.` +
        (problems.length ? ` ${problems.length} could not be added; see below.` : ''),
    );
  }

  protected remove(record: RecordFile): void {
    const list = this.records();
    const index = list.indexOf(record);
    const rest = list.filter((r) => r !== record);
    this.records.set(rest);
    this.fileStatus.set(
      `“${record.file.name}” removed. ${rest.length} ${rest.length === 1 ? 'file' : 'files'} in your list.`,
    );
    // Keep keyboard users in place: the next file's remove button, else the add button.
    const target = rest[index] ?? rest[index - 1];
    this.focusLater(() =>
      this.host.nativeElement.querySelector<HTMLElement>(
        target ? `#bk-remove-${target.id}` : '#bk-files',
      ),
    );
  }

  private focusLater(target: () => HTMLElement | null | undefined): void {
    afterNextRender(() => target()?.focus(), { injector: this.injector });
  }
}
