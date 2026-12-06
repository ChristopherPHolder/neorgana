import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

interface ChecklistItem {
  readonly id: string;
  readonly text: string;
  readonly detail?: string;
}

const ITEMS: readonly ChecklistItem[] = [
  {
    id: 'dates',
    text: 'Travel dates and the clinic agreed with your programme consultant',
    detail: 'Book flights and a place to stay once the dates are agreed.',
  },
  {
    id: 'passports',
    text: 'Passports for you and your child, valid for the whole stay',
    detail: 'Check the entry rules for your nationality, and for any country you pass through.',
  },
  {
    id: 'relationship',
    text: 'Proof of your relationship to your child',
    detail:
      'Such as a birth or adoption certificate. If your surnames differ, or you are not the parent, carry more, such as written parental consent.',
  },
  {
    id: 'records',
    text: "Copies of your child's medical records, on paper and on a phone or memory stick",
  },
  {
    id: 'medicines',
    text: "Your child's current medicines, in their original packaging, with the prescription",
  },
  {
    id: 'equipment',
    text: 'Mobility aids and medical equipment, with the airline told in advance',
  },
  {
    id: 'insurance',
    text: 'Travel insurance details that cover your trip',
  },
  {
    id: 'home-team',
    text: "Your home clinicians' contact details, so records can reach them after treatment",
  },
  {
    id: 'comfort',
    text: 'Comfort items your child relies on: a toy, a blanket, familiar snacks',
  },
];

/**
 * A pre-arrival checklist families can tick. State lives in memory only:
 * nothing is stored or sent, and the ticks clear when the page is left.
 */
@Component({
  selector: 'app-pre-arrival-checklist',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="head">
      <p class="progress" aria-live="polite">{{ done() }} of {{ items.length }} ticked</p>
      <div class="bar" aria-hidden="true">
        <span [style.width.%]="(done() / items.length) * 100"></span>
      </div>
    </div>

    <fieldset>
      <legend class="visually-hidden">Pre-arrival checklist</legend>
      @for (item of items; track item.id) {
        <div class="item" [class.on]="ticked().has(item.id)">
          <input
            type="checkbox"
            [id]="'pac-' + item.id"
            [checked]="ticked().has(item.id)"
            (change)="toggle(item.id)"
            [attr.aria-describedby]="item.detail ? 'pac-' + item.id + '-d' : null"
          />
          <label [for]="'pac-' + item.id">
            {{ item.text }}
            @if (item.detail) {
              <span class="detail" [id]="'pac-' + item.id + '-d'">{{ item.detail }}</span>
            }
          </label>
        </div>
      }
    </fieldset>

    <div class="foot">
      <p class="small">
        Your ticks stay on this page only. Nothing is saved or sent, and they clear when you leave.
      </p>
      <button type="button" class="btn btn-ghost" [disabled]="done() === 0" (click)="clear()">
        Clear all ticks
      </button>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .head {
      display: grid;
      gap: 0.5rem;
      margin-bottom: 1.25rem;
    }
    .progress {
      margin: 0;
      font-weight: 600;
    }
    .bar {
      height: 6px;
      border-radius: 100px;
      background: var(--line);
      overflow: hidden;
    }
    .bar span {
      display: block;
      height: 100%;
      background: var(--leaf);
      transition: width 0.25s var(--ease);
    }
    fieldset {
      margin: 0;
      padding: 0;
      border: 0;
      min-width: 0;
    }
    .item {
      display: grid;
      grid-template-columns: 1.5rem minmax(0, 1fr);
      gap: 0.85rem;
      align-items: start;
      border-top: 1px solid var(--line);
    }
    .item:last-child {
      border-bottom: 1px solid var(--line);
    }
    .item input {
      width: 1.5rem;
      height: 1.5rem;
      margin: 0.95rem 0 0;
      accent-color: var(--leaf-text);
      cursor: pointer;
    }
    .item label {
      display: block;
      min-height: 44px;
      padding: 0.9rem 0;
      font-weight: 500;
      line-height: 1.5;
      cursor: pointer;
    }
    .item.on label {
      color: var(--ink-2);
    }
    .detail {
      display: block;
      margin-top: 0.2rem;
      font-size: 0.875rem;
      font-weight: 400;
      color: var(--muted-text);
    }
    .foot {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      align-items: center;
      justify-content: space-between;
      margin-top: 1.5rem;
    }
    .foot .small {
      margin: 0;
      max-width: 44ch;
    }
    @media (prefers-reduced-motion: reduce) {
      .bar span {
        transition: none;
      }
    }
  `,
})
export class PreArrivalChecklist {
  protected readonly items = ITEMS;
  protected readonly ticked = signal<ReadonlySet<string>>(new Set());
  protected readonly done = computed(() => this.ticked().size);

  protected toggle(id: string): void {
    this.ticked.update((set) => {
      const next = new Set(set);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  protected clear(): void {
    this.ticked.set(new Set());
  }
}
