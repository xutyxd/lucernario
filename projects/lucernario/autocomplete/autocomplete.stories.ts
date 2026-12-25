import { Component, computed, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LcAutocomplete, LcAutocompleteTrigger } from '@xutyxd/lucernario/autocomplete';
import { LcOption } from '@xutyxd/lucernario/core';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LcInput } from '@xutyxd/lucernario/input';
import preview from '../.storybook/preview';

interface Node {
  id: string;
  name: string;
}

const NODES: Node[] = [
  { id: 'tyo', name: 'Tokyo' },
  { id: 'osa', name: 'Osaka' },
  { id: 'kyo', name: 'Kyoto' },
  { id: 'fra', name: 'Frankfurt' },
  { id: 'mad', name: 'Madrid' },
  { id: 'sfo', name: 'San Francisco' },
];

@Component({
  selector: 'lc-autocomplete-demo',
  imports: [ReactiveFormsModule, LcAutocomplete, LcAutocompleteTrigger, LcOption, LcInput, LcIcon, ...LC_FORM_FIELD_DIRECTIVES],
  template: `
    <lc-form-field style="max-width: 360px">
      <lc-label>Second region</lc-label>
      <lc-icon lcPrefix>dns</lc-icon>
      <input lcInput [formControl]="node" [lcAutocomplete]="nodes" placeholder="Type a city" (input)="query.set($any($event.target).value)" />
      <lc-autocomplete #nodes autoActiveFirstOption [displayWith]="display">
        @for (n of filtered(); track n.id) {
          <lc-option [value]="n">{{ n.name }} · NODE-{{ n.id.toUpperCase() }}</lc-option>
        }
      </lc-autocomplete>
    </lc-form-field>
    <p class="lc-code-sm">value: {{ json(node.value) }}</p>
  `,
})
class AutocompleteDemo {
  readonly node = new FormControl<Node | string | null>(null);
  readonly query = signal('');
  readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    return NODES.filter((n) => n.name.toLowerCase().includes(q));
  });
  readonly display = (n: Node) => n.name;
  readonly json = (v: unknown) => JSON.stringify(v);
}

const meta = preview.meta({
  title: 'Components/Autocomplete',
  component: LcAutocomplete,
  subcomponents: { LcAutocompleteTrigger },
  parameters: {
    docs: {
      description: {
        component:
          'Suggestion panel for a text input. You filter the options; the trigger handles the panel, ' +
          'keyboard and forms. Import from `@xutyxd/lucernario/autocomplete`.',
      },
    },
  },
});

export const Filtered = meta.story({
  render: () => ({ moduleMetadata: { imports: [AutocompleteDemo] }, template: '<lc-autocomplete-demo />' }),
});
