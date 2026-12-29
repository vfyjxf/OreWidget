import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick } from 'vue';
import { describe, it, expect, vi } from 'vitest';
import {
  OreThemeProvider,
  useOreTheme,
  createOreTheme,
  OreIcon,
  OreButton,
  OreIconButton,
  OreInput,
  OreTextarea,
  OreSwitch,
  OreCheckbox,
  OreDropzone,
  OreModal,
  OreTabs,
  OreGrid,
  OreSurface,
  OreSlotFrame,
  OreBackground,
  OreBanner,
} from '../src';

describe('Vue components', () => {
  it('updates the injected theme and CSS variables together', async () => {
    const Child = defineComponent({
      setup() {
        const theme = useOreTheme();
        return () => h('span', theme.value.theme.id + '/' + theme.value.hoverStyle);
      },
    });
    const wrapper = mount(OreThemeProvider, { slots: { default: Child } });
    expect(wrapper.text()).toBe('ore-dark/lift');
    const light = createOreTheme('ore-light', { id: 'snow', name: 'Snow' });
    await wrapper.setProps({ theme: light, hoverStyle: 'contour' });
    expect(wrapper.text()).toBe('snow/contour');
    expect(wrapper.attributes('data-ore-mode')).toBe('light');
    expect(wrapper.element.style.getPropertyValue('--ore-bg-panel')).toBe(light.tokens.bgPanel);
  });

  it('renders pixel assets, then scalable glyphs while retaining attributes', async () => {
    const icon = mount(OreIcon, {
      props: { name: 'chest', size: 32, ariaLabel: 'Inventory' },
      attrs: { class: 'inventory' },
    });
    expect(icon.get('img').attributes('alt')).toBe('Inventory');
    expect(icon.classes()).toContain('inventory');
    await icon.setProps({ name: 'chevron-left' });
    expect(icon.get('svg').attributes('aria-label')).toBe('Inventory');
    expect(icon.findAll('rect').length).toBeGreaterThan(0);
  });

  it('forwards button attributes and slots and prevents clicks when loading', async () => {
    const click = vi.fn();
    const wrapper = mount(OreButton, {
      attrs: { onClick: click },
      props: { type: 'submit' },
      slots: { default: 'Save', iconLeft: '+' },
    });
    expect(wrapper.text()).toBe('+Save');
    expect(wrapper.attributes('type')).toBe('submit');
    await wrapper.trigger('click');
    await wrapper.setProps({ loading: true, tone: 'primary' });
    expect(wrapper.classes()).toContain('ore-brick--primary');
    expect(wrapper.get('[role=status]').attributes('aria-label')).toBe('Loading');
    wrapper.element.click();
    expect(click).toHaveBeenCalledTimes(1);
    const close = mount(OreIconButton, { props: { icon: 'close', label: 'Dismiss' } });
    expect(close.attributes('aria-label')).toBe('Dismiss');
    expect(close.attributes('type')).toBe('button');
  });

  it('links generated IDs, validation feedback and native attributes to each input', async () => {
    const input = mount(OreInput, {
      props: { label: 'Name', hint: 'Enter a name', clearable: true },
      attrs: { required: true, maxlength: 12 },
    });
    const field = input.get('input');
    expect(field.attributes('id')).toBeTruthy();
    expect(input.get('label').attributes('for')).toBe(field.attributes('id'));
    expect(field.element.maxLength).toBe(12);
    expect(field.element.validity.valueMissing).toBe(true);
    await field.setValue('Alex');
    await input.get('button').trigger('click');
    expect(input.emitted('update:modelValue')).toEqual([['Alex'], ['']]);
    await input.setProps({ error: 'Required' });
    expect(field.attributes('aria-invalid')).toBe('true');
    expect(input.get('#' + field.attributes('aria-describedby')).text()).toBe('Required');
    const area = mount(OreTextarea, { props: { rows: 5 } });
    expect(area.get('textarea').element.rows).toBe(5);
    await area.get('textarea').setValue('one\ntwo');
    expect(area.emitted('update:modelValue')).toEqual([['one\ntwo']]);
  });

  it('exposes mixed and locked states and emits boolean changes', async () => {
    const checkbox = mount(OreCheckbox, { props: { indeterminate: true } });
    expect(checkbox.get('button').attributes('aria-checked')).toBe('mixed');
    await checkbox.get('button').trigger('click');
    expect(checkbox.emitted('update:modelValue')).toEqual([[true]]);
    const control = mount(OreSwitch, { props: { locked: true, label: 'Music' } });
    expect(control.get('button').element.disabled).toBe(true);
    await control.setProps({ locked: false, shape: 'lever' });
    await control.get('button').trigger('click');
    expect(control.get('button').attributes('aria-checked')).toBe('true');
  });

  it('preserves File identity on drop and removes only the chosen file', async () => {
    const files = [new File(['a'], 'a.txt'), new File(['b'], 'b.txt')];
    const drop = mount(OreDropzone);
    await drop.get('.ore-dropzone').trigger('drop', { dataTransfer: { files } });
    expect(drop.emitted<[File[]]>('update:modelValue')![0][0][1]).toBe(files[1]);
    await drop.get('[aria-label="Remove a.txt"]').trigger('click');
    expect(drop.emitted('update:modelValue')![1]).toEqual([[files[1]]]);
    await drop.setProps({ disabled: true });
    await drop.get('.ore-dropzone').trigger('drop', { dataTransfer: { files } });
    expect(drop.emitted('update:modelValue')).toHaveLength(2);
  });

  it('replaces the selection in single file mode', async () => {
    const drop = mount(OreDropzone, { props: { multiple: false } });
    for (const name of ['one', 'two']) {
      await drop.get('.ore-dropzone').trigger('drop', { dataTransfer: { files: [new File([], name)] } });
    }
    expect(drop.findAll('[aria-label^="Remove"]')).toHaveLength(1);
    expect(drop.find('[aria-label="Remove two"]').exists()).toBe(true);
  });

  it('synchronizes dialog state and respects persistent mode', async () => {
    const modal = mount(OreModal, {
      props: { title: 'Confirm', persistent: true },
      slots: { footer: 'Actions' },
    });
    // jsdom does not implement the native dialog methods.
    const dialog = modal.get('dialog').element;
    dialog.showModal = () => {
      dialog.open = true;
    };
    dialog.close = () => {
      dialog.open = false;
    };
    await modal.setProps({ open: true });
    expect(dialog.open).toBe(true);
    expect(modal.get('.ore-surface--footer').text()).toBe('Actions');
    await modal.trigger('cancel');
    expect(dialog.open).toBe(true);
    await modal.setProps({ persistent: false });
    await modal.trigger('cancel');
    await nextTick();
    expect(dialog.open).toBe(false);
    expect(modal.emitted('update:open')).toEqual([[false]]);
    expect(modal.emitted('close')).toHaveLength(1);
  });

  it('navigates enabled tabs with arrows and associates the active panel', async () => {
    const tabs = mount(OreTabs, {
      attachTo: document.body,
      props: {
        label: 'Pages',
        items: [
          { id: 'a', label: 'A' },
          { id: 'b', label: 'B', disabled: true },
          { id: 'c', label: 'C' },
        ],
      },
      slots: { default: ({ item }) => item.label },
    });
    const buttons = tabs.findAll('button');
    await buttons[0].trigger('keydown', { key: 'ArrowRight' });
    expect(document.activeElement).toBe(buttons[2].element);
    expect(tabs.get('[role=tabpanel]').text()).toBe('C');
    expect(tabs.get('[role=tabpanel]').attributes('aria-labelledby')).toBe(buttons[2].attributes('id'));
    await buttons[2].trigger('keydown', { key: 'ArrowRight' });
    expect(tabs.emitted('update:modelValue')).toEqual([['c'], ['a']]);
    tabs.unmount();
  });

  it('composes layout, frame and feedback slots', () => {
    const wrapper = mount(OreBackground, {
      props: { pattern: 'panorama' },
      slots: {
        default: () =>
          h(OreGrid, { columns: 2, cellSize: 48 }, () => [
            h(OreSurface, { padding: 'sm' }, () => h(OreSlotFrame, { selected: true }, () => 'Item')),
            h(OreBanner, { tone: 'danger' }, () => 'Unavailable'),
          ]),
      },
    });
    expect(wrapper.getComponent(OreGrid).element.style.gridTemplateColumns).toBe('repeat(2, 48px)');
    expect(wrapper.get('button').attributes('data-selected')).toBe('true');
    expect(wrapper.get('[role=alert]').text()).toBe('Unavailable');
  });
});
