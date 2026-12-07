import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  OreButton,
  OreChatBox,
  OreColorPicker,
  OreCommandPalette,
  OreCraftingGrid,
  OreDropdownMenu,
  OreIcon,
  OreInventory,
  OreModal,
  OreNumberInput,
  OrePagination,
  OreSelect,
  OreStepper,
  OreSwitch,
  OreTable,
  OreTabs,
  OreTagInput,
  OreThemeProvider,
  createOreTheme,
  useOreTheme,
} from './index';

function ThemeProbe() {
  const { themeId, setTheme, hoverStyle, setHoverStyle, motion, setMotion } = useOreTheme();
  return (
    <div>
      <span data-testid="theme-id">{themeId}</span>
      <span data-testid="hover-style">{hoverStyle}</span>
      <span data-testid="motion-mode">{motion}</span>
      <button onClick={() => setTheme('ore-light')}>to-light</button>
      <button onClick={() => setHoverStyle('contour')}>to-contour</button>
      <button onClick={() => setMotion('smooth')}>to-smooth</button>
    </div>
  );
}

describe('@ore-widget/react core library', () => {
  it('switches built-in themes, hover highlight styles, and motion modes cleanly', () => {
    render(
      <OreThemeProvider defaultTheme="ore-dark" defaultHoverStyle="lift" defaultMotion="pixel">
        <ThemeProbe />
      </OreThemeProvider>
    );

    expect(screen.getByTestId('theme-id')).toHaveTextContent('ore-dark');
    expect(screen.getByTestId('hover-style')).toHaveTextContent('lift');
    expect(screen.getByTestId('motion-mode')).toHaveTextContent('pixel');
    expect(document.documentElement.getAttribute('data-ore-motion')).toBe('pixel');

    fireEvent.click(screen.getByText('to-light'));
    fireEvent.click(screen.getByText('to-contour'));
    fireEvent.click(screen.getByText('to-smooth'));

    expect(screen.getByTestId('theme-id')).toHaveTextContent('ore-light');
    expect(screen.getByTestId('hover-style')).toHaveTextContent('contour');
    expect(screen.getByTestId('motion-mode')).toHaveTextContent('smooth');
    expect(document.documentElement.getAttribute('data-ore-motion')).toBe('smooth');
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
            { id: '1', itemKey: 'sword', name: 'Diamond Sword', icon: <OreIcon name="sword" size={24} /> },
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

  it('supports Data, Navigation, Overlay & Game companion components (Table, Pagination, Stepper, DropdownMenu, CommandPalette, CraftingGrid, ChatBox)', () => {
    const onPage = vi.fn();
    const onStep = vi.fn();
    const onMenu = vi.fn();
    const onPaletteRun = vi.fn();
    const onCraft = vi.fn();
    const onChat = vi.fn();

    render(
      <OreThemeProvider>
        <OreTable
          columns={[
            { key: 'name', header: 'Player', sortable: true },
            { key: 'lvl', header: 'Level', sortable: true, sortValue: (r) => r.lvl },
          ]}
          data={[
            { id: '1', name: 'Zed', lvl: 10 },
            { id: '2', name: 'Alex', lvl: 30 },
          ]}
        />
        <OrePagination page={1} totalPages={5} onChange={onPage} />
        <OreStepper
          activeIndex={0}
          onStepClick={onStep}
          steps={[
            { id: 'a', label: 'Info' },
            { id: 'b', label: 'Launch' },
          ]}
        />
        <OreDropdownMenu
          trigger={<OreButton>More Actions</OreButton>}
          items={[{ id: 'dup', label: 'Duplicate', onSelect: onMenu }]}
        />
        <OreCommandPalette
          open
          onClose={() => {}}
          items={[{ id: 'c1', label: 'Teleport Spawn', onSelect: onPaletteRun }]}
        />
        <OreCraftingGrid
          ingredients={{
            gem: { id: 'gem', name: 'Diamond', icon: <OreIcon name="star-gold" size={20} /> },
            stick: { id: 'stick', name: 'Stick', icon: <OreIcon name="construction" size={20} /> },
          }}
          recipes={[
            {
              id: 'sword',
              label: 'Diamond Sword',
              pattern: [null, 'gem', null, null, 'gem', null, null, 'stick', null],
              result: { id: 'out-sword', name: 'Diamond Sword', icon: <OreIcon name="sword" size={24} /> },
            },
          ]}
          onCraft={onCraft}
        />
        <OreChatBox messages={[{ id: 'm1', sender: 'Steve', text: 'Hello' }]} onSend={onChat} />
      </OreThemeProvider>
    );

    // Table sorting
    fireEvent.click(screen.getByText('Player'));
    const rows = screen.getAllByRole('row');
    expect(rows[1]).toHaveTextContent('Alex');

    // Pagination
    fireEvent.click(screen.getByRole('button', { name: '2' }));
    expect(onPage).toHaveBeenCalledWith(2);

    // Stepper
    fireEvent.click(screen.getByRole('button', { name: /Launch/i }));
    expect(onStep).toHaveBeenCalledWith(1);

    // DropdownMenu
    fireEvent.click(screen.getByRole('button', { name: 'More Actions' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Duplicate' }));
    expect(onMenu).toHaveBeenCalledTimes(1);

    // CommandPalette
    fireEvent.click(screen.getByRole('option', { name: /Teleport Spawn/i }));
    expect(onPaletteRun).toHaveBeenCalledTimes(1);

    // CraftingGrid default recipe output click (last slot button matching Diamond Sword)
    const swordBtns = screen.getAllByRole('button', { name: 'Diamond Sword' });
    fireEvent.click(swordBtns[swordBtns.length - 1]);
    expect(onCraft).toHaveBeenCalledTimes(1);

    // ChatBox send
    fireEvent.change(screen.getByPlaceholderText('Send message or /command...'), { target: { value: 'GG!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(onChat).toHaveBeenCalledWith('GG!');
  });
});
