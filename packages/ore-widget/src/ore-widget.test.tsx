import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  OreButton,
  OreColorPicker,
  OreIcon,
  OreInventory,
  OreModal,
  OreNumberInput,
  OreSelect,
  OreSwitch,
  OreTabs,
  OreTagInput,
  OreThemeProvider,
  createOreTheme,
  useOreTheme,
} from './index';

function ThemeProbe() {
  const { themeId, setTheme, hoverStyle, setHoverStyle } = useOreTheme();
  return (
    <div>
      <span data-testid="theme-id">{themeId}</span>
      <span data-testid="hover-style">{hoverStyle}</span>
      <button onClick={() => setTheme('ore-light')}>to-light</button>
      <button onClick={() => setHoverStyle('contour')}>to-contour</button>
    </div>
  );
}

describe('@ore-widget/react core library', () => {
  it('switches built-in themes and hover highlight styles cleanly', () => {
    render(
      <OreThemeProvider defaultTheme="ore-dark" defaultHoverStyle="lift">
        <ThemeProbe />
      </OreThemeProvider>
    );

    expect(screen.getByTestId('theme-id')).toHaveTextContent('ore-dark');
    expect(screen.getByTestId('hover-style')).toHaveTextContent('lift');

    fireEvent.click(screen.getByText('to-light'));
    fireEvent.click(screen.getByText('to-contour'));

    expect(screen.getByTestId('theme-id')).toHaveTextContent('ore-light');
    expect(screen.getByTestId('hover-style')).toHaveTextContent('contour');
  });

  it('derives custom themes via createOreTheme()', () => {
    const custom = createOreTheme('ore-dark', {
      id: 'emerald-forge',
      name: 'Emerald Forge',
      tokens: { accent: '#00ff88' },
    });
    expect(custom.id).toBe('emerald-forge');
    expect(custom.tokens.accent).toBe('#00ff88');
    expect(custom.tokens.bgPanel).toBe('#313235');
  });

  it('triggers OreButton click and supports compound OreSwitch with icon badge', () => {
    const onClick = vi.fn();
    const onToggle = vi.fn();
    render(
      <OreThemeProvider>
        <OreButton tone="primary" onClick={onClick}>
          Play World
        </OreButton>
        <OreSwitch
          label="Chest Sync"
          defaultChecked
          onChange={onToggle}
          badge={(on) => <OreIcon name={on ? 'chest' : 'chest-dim'} size={20} />}
        />
      </OreThemeProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Play World' }));
    expect(onClick).toHaveBeenCalledTimes(1);

    const sw = screen.getByRole('switch', { name: 'Chest Sync' });
    expect(sw).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'false');
    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it('supports OreSelect dropdown selection and OreTabs switching', () => {
    const onSelect = vi.fn();
    render(
      <OreThemeProvider>
        <OreSelect
          label="Difficulty"
          value="normal"
          onChange={onSelect}
          options={[
            { value: 'peaceful', label: 'Peaceful' },
            { value: 'normal', label: 'Normal' },
            { value: 'hard', label: 'Hard' },
          ]}
        />
        <OreTabs
          items={[
            { id: 'a', label: 'General', content: <div>General Body</div> },
            { id: 'b', label: 'Cheats', content: <div>Cheats Body</div> },
          ]}
        />
      </OreThemeProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Normal/i }));
    fireEvent.click(screen.getByRole('option', { name: 'Hard' }));
    expect(onSelect).toHaveBeenCalledWith('hard');

    expect(screen.getByText('General Body')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Cheats' }));
    expect(screen.getByText('Cheats Body')).toBeInTheDocument();
  });

  it('picks up and moves items in OreInventory and opens/closes OreModal', () => {
    const onInvChange = vi.fn();
    const onClose = vi.fn();
    render(
      <OreThemeProvider>
        <OreInventory
          columns={3}
          hotbarSlots={0}
          onChange={onInvChange}
          defaultItems={[
            { id: '1', sprite: 'diamond-sword', name: 'Diamond Sword' },
            null,
            null,
          ]}
        />
        <OreModal open onClose={onClose} title="Confirm Reset">
          Reset world?
        </OreModal>
      </OreThemeProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Diamond Sword' }));
    const emptySlots = screen.getAllByRole('button', { name: 'Empty slot' });
    fireEvent.click(emptySlots[0]);
    expect(onInvChange).toHaveBeenCalledTimes(1);
    const updated = onInvChange.mock.calls[0][0];
    expect(updated[0]).toBeNull();
    expect(updated[1]?.name).toBe('Diamond Sword');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('supports standalone switch shapes and advanced form controls (NumberInput, TagInput, ColorPicker)', () => {
    const onNum = vi.fn();
    const onTag = vi.fn();
    const onColor = vi.fn();
    render(
      <OreThemeProvider>
        <OreSwitch shape="flush" aria-label="Flush Toggle" />
        <OreSwitch shape="lever" aria-label="Lever Toggle" />
        <OreNumberInput label="Ticks" value={20} onChange={onNum} />
        <OreTagInput label="Tags" defaultTags={['pvp']} onChange={onTag} />
        <OreColorPicker label="Dye" defaultValue="#3C8527" onChange={onColor} />
      </OreThemeProvider>
    );

    fireEvent.click(screen.getByRole('switch', { name: 'Flush Toggle' }));
    expect(screen.getByRole('switch', { name: 'Flush Toggle' })).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Increment' }));
    expect(onNum).toHaveBeenCalledWith(21);

    fireEvent.click(screen.getByRole('button', { name: '+ realms' }));
    expect(onTag).toHaveBeenCalledWith(['pvp', 'realms']);

    fireEvent.click(screen.getByRole('button', { name: /Diamond #2CC7BF/i }));
    expect(onColor).toHaveBeenCalledWith('#2CC7BF');
  });
});
