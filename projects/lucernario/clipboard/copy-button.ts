import { Clipboard } from '@angular/cdk/clipboard';
import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  numberAttribute,
  output,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import {
  _LcButtonStyles,
  LcButtonAppearance,
  lcButtonClasses,
  LcButtonSize,
} from '@xutyxd/lucernario/button';
import { LcColor, LcIntl } from '@xutyxd/lucernario/core';
import { LcIcon } from '@xutyxd/lucernario/icon';

/**
 * Button that copies text to the clipboard and confirms with a check mark.
 * Without content it renders as an icon button.
 *
 *   <button [lcCopyButton]="seed" lcFieldAction></button>
 *   <button [lcCopyButton]="codes.join('\n')" appearance="filled">Copy All Codes</button>
 */
@Component({
  selector: 'button[lcCopyButton]',
  exportAs: 'lcCopyButton',
  imports: [LcIcon],
  template: `
    <lc-icon>{{ copied() ? 'check' : 'content_copy' }}</lc-icon>
    <span #label class="lc-copy-button__label"><ng-content /></span>
  `,
  styles: `.lc-copy-button__label:empty { display: none; }`,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    type: 'button',
    '[class]': 'classes()',
    '[attr.aria-label]': 'hasLabel() ? null : copied() ? intl.copied : intl.copy',
    '(click)': 'copy()',
  },
})
export class LcCopyButton {
  protected readonly intl = inject(LcIntl);
  private readonly clipboard = inject(Clipboard);

  /** Text to copy. */
  readonly text = input.required<string>({ alias: 'lcCopyButton' });
  readonly appearance = input<LcButtonAppearance>('soft');
  readonly color = input<LcColor>('primary');
  readonly size = input<LcButtonSize>('md');
  /** How long the confirmation stays, in ms. */
  readonly feedbackDuration = input(1500, { transform: numberAttribute });
  /** Emits whether the copy succeeded. */
  readonly copiedChange = output<boolean>({ alias: 'copied' });

  readonly copied = signal(false);
  protected readonly hasLabel = signal(false);
  private readonly label = viewChild.required<ElementRef<HTMLElement>>('label');
  private timer: ReturnType<typeof setTimeout> | undefined;

  protected readonly classes = computed(
    () =>
      lcButtonClasses({
        appearance: this.appearance(),
        color: this.color(),
        size: this.size(),
        icon: !this.hasLabel(),
      }) + ' lc-copy-button',
  );

  constructor() {
    inject(_CdkPrivateStyleLoader).load(_LcButtonStyles);
    afterNextRender(() => this.hasLabel.set(!!this.label().nativeElement.textContent?.trim()));
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  copy(): void {
    const success = this.clipboard.copy(this.text());
    this.copiedChange.emit(success);
    if (!success) return;
    this.copied.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.copied.set(false), this.feedbackDuration());
  }
}
