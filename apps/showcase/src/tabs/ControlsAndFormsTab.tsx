import React, { useState } from 'react';
import {
  OreCheckbox,
  OreColorPicker,
  OreCommandInput,
  OreCounterStepper,
  OreDivider,
  OreDropzone,
  OreFieldset,
  OreFormRow,
  OreGrid,
  OreIcon,
  OreInput,
  OreKeybindInput,
  OreMultiSelect,
  OreNumberInput,
  OreRadioGroup,
  OreRangeSlider,
  OreRating,
  OreSelect,
  OreSlider,
  OreStack,
  OreSurface,
  OreSwitch,
  OreTagInput,
  OreTextarea,
  OreWindow,
  useOreToast,
} from '@ore-widget/react';

import { ORE_ITEM_SPRITE_ASSETS } from '../components/OreItemSprite';

export function ControlsAndFormsTab() {
  const toast = useOreToast();
  const [masterVol, setMasterVol] = useState(80);
  const [renderDist, setRenderDist] = useState(16);
  const [fovStep, setFovStep] = useState(70);
  const [dangerLimit, setDangerLimit] = useState(60);
  const [oreDepthRange, setOreDepthRange] = useState<[number, number]>([-48, 16]);
  const [spawnRange, setSpawnRange] = useState<[number, number]>([24, 96]);
  const [tickRate, setTickRate] = useState(20);
  const [maxEntities, setMaxEntities] = useState(128);
  const [sleepPct, setSleepPct] = useState(50);
  const [difficulty, setDifficulty] = useState<'peaceful' | 'easy' | 'normal' | 'hard'>('normal');
  const [worldType, setWorldType] = useState<'infinite' | 'flat' | 'old'>('infinite');
  const [chatFilter, setChatFilter] = useState<'all' | 'friends' | 'muted'>('all');
  const [bannerDye, setBannerDye] = useState('#3C8527');
  const [enabledPacks, setEnabledPacks] = useState<string[]>(['ore-ui', 'classic-sfx']);
  const [packRating, setPackRating] = useState(4);
  const [searchSeed, setSearchSeed] = useState('-48291044312');

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={18}>
        {/* ROW 1: Complete Switch Variants (4 Shapes × 4 Sizes × 5 Track Tones + Optional Badge) & Sliders */}
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreFieldset
            legend="OreSwitch — 4 Shapes × 4 Sizes × 5 Track Variants"
            icon={<OreIcon name="redstone-lamp" size={18} />}
          >
            <OreFormRow label="XS / SM Stepped" description="36×22px & 46×30px ultra-compact switches">
              <OreStack direction="row" gap={12} align="center">
                <OreSwitch size="xs" defaultChecked aria-label="XS Switch" />
                <OreSwitch size="sm" defaultChecked aria-label="SM Switch" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label="MD / LG Classic Stepped" description="Pure Bedrock stepped switches without icon chrome">
              <OreStack direction="row" gap={12} align="center">
                <OreSwitch size="md" defaultChecked aria-label="MD Switch" />
                <OreSwitch size="lg" variant="gold" defaultChecked aria-label="LG Gold Switch" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label="Flush Inline Rail (SM / MD / LG)" description="Thumb sits flush inside recessed rail — great for dense forms">
              <OreStack direction="row" gap={10} align="center">
                <OreSwitch shape="flush" size="sm" defaultChecked aria-label="Flush SM" />
                <OreSwitch shape="flush" size="md" variant="realms" defaultChecked aria-label="Flush MD" />
                <OreSwitch shape="flush" size="lg" variant="redstone" defaultChecked aria-label="Flush LG" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label="Labeled Track Toggle (ON/OFF · DAY/NITE)" description="Explicit status label embedded inside the recessed channel">
              <OreStack direction="row" gap={10} align="center">
                <OreSwitch shape="labeled" defaultChecked aria-label="Labeled ON OFF" />
                <OreSwitch shape="labeled" variant="gold" onLabel="DAY" offLabel="NITE" defaultChecked={false} aria-label="Day Night" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label="Rocker Lever & Special States" description="Dual-half rocker · Hardcore heart thumb · Locked padlock">
              <OreStack direction="row" gap={10} align="center" wrap>
                <OreSwitch shape="lever" defaultChecked onLabel="YES" offLabel="NO" aria-label="Rocker Lever" />
                <OreSwitch variant="hardcore" defaultChecked thumbIcon={<OreIcon name="hardcore-heart" size={16} />} aria-label="Hardcore Toggle" />
                <OreSwitch locked checked={false} aria-label="Locked Toggle" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label="Optional Compound Badge Composition" description="Stepped switch optionally fused with an OreBrick badge + LED">
              <OreStack direction="row" gap={10} align="center" wrap>
                <OreSwitch
                  size="sm"
                  defaultChecked
                  aria-label="Compound Chest Sync"
                  badge={(on) => <OreIcon name={on ? 'chest' : 'chest-dim'} size={16} />}
                />
                <OreSwitch
                  size="md"
                  variant="realms"
                  defaultChecked
                  aria-label="Compound Realms Sync"
                  badge={<OreIcon name="nether-portal" size={18} />}
                />
              </OreStack>
            </OreFormRow>
          </OreFieldset>

          <OreWindow title="OreSlider · OreRangeSlider · OreNumberInput · OreCounterStepper" variant="elevated">
            <OreStack gap={13}>
              <OreSlider
                size="sm"
                tone="accent"
                label="Audio Volume (SM · Accent + Steppers)"
                min={0}
                max={100}
                step={5}
                showSteppers
                value={masterVol}
                onChange={setMasterVol}
                formatValue={(v) => `${v}%`}
              />
              <OreSlider
                size="md"
                tone="primary"
                variant="blocks"
                label="Chunk Distance (MD · Primary Discrete Blocks)"
                min={4}
                max={32}
                step={4}
                value={renderDist}
                onChange={setRenderDist}
                formatValue={(v) => `${v} Chunks`}
              />
              <OreSlider
                size="lg"
                tone="gold"
                showSteppers
                label="Hero FOV (LG · Gold + Steppers)"
                min={30}
                max={110}
                step={5}
                value={fovStep}
                onChange={setFovStep}
                formatValue={(v) => `${v}°`}
              />
              <OreSlider
                size="sm"
                tone="danger"
                label="TNT Blast Cap (SM · Danger Tone)"
                min={0}
                max={100}
                step={10}
                value={dangerLimit}
                onChange={setDangerLimit}
                formatValue={(v) => `${v} Blocks`}
              />
              <OreGrid columns={2} gap={10}>
                <OreRangeSlider
                  size="sm"
                  tone="realms"
                  label="Diamond Ore Y-Level"
                  min={-64}
                  max={64}
                  step={4}
                  minGap={8}
                  value={oreDepthRange}
                  onChange={setOreDepthRange}
                  formatValue={([a, b]) => `Y ${a}..${b}`}
                />
                <OreRangeSlider
                  size="sm"
                  tone="primary"
                  label="Mob Spawn Radius"
                  min={0}
                  max={128}
                  step={8}
                  minGap={16}
                  value={spawnRange}
                  onChange={setSpawnRange}
                  formatValue={([a, b]) => `${a}–${b}m`}
                />
              </OreGrid>
              <OreDivider />
              <OreGrid columns={3} gap={8}>
                <OreNumberInput
                  size="sm"
                  label="Tick Rate (SM)"
                  min={1}
                  max={200}
                  value={tickRate}
                  onChange={setTickRate}
                  unit="tps"
                />
                <OreNumberInput
                  size="md"
                  label="Max Mobs (MD)"
                  min={10}
                  max={500}
                  step={8}
                  value={maxEntities}
                  onChange={setMaxEntities}
                  unit="mob"
                />
                <OreCounterStepper
                  size="sm"
                  label="Players Sleep"
                  min={0}
                  max={100}
                  step={10}
                  suffix="%"
                  value={sleepPct}
                  onChange={setSleepPct}
                />
              </OreGrid>
            </OreStack>
          </OreWindow>
        </OreGrid>

        {/* ROW 2: Rich Inputs, Command Console, Tag Input, Multi-Select, Select Sizes, Textarea & Dropzone */}
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreStack gap={16}>
            <OreWindow title="OreCommandInput · OreInput (States & Sizes) · OreTagInput · OreMultiSelect" variant="elevated">
              <OreStack gap={14}>
                <OreCommandInput
                  label="Command Block Console (Tab / Enter Autocomplete)"
                  onSubmit={(cmd) =>
                    toast.push({ variant: 'goal', eyebrow: 'Command Executed', title: cmd, iconSrc: ORE_ITEM_SPRITE_ASSETS['redstone'] })
                  }
                />
                <OreGrid columns={3} gap={8}>
                  <OreInput size="sm" label="Input SM" defaultValue="Small" />
                  <OreInput size="md" label="Input MD" defaultValue="Medium" />
                  <OreInput size="lg" label="Input LG" defaultValue="Large" />
                </OreGrid>
                <OreGrid columns={2} gap={8}>
                  <OreInput
                    label="Clearable + Prefix"
                    prefixIcon={<OreIcon name="compass" size={16} />}
                    value={searchSeed}
                    onChange={(e) => setSearchSeed(e.target.value)}
                    clearable
                    onClear={() => setSearchSeed('')}
                    hint="Negative or alphanumeric world seed"
                  />
                  <OreInput
                    label="Validation Error State"
                    defaultValue="invalid port: 99999"
                    error="Port must be between 1024 and 65535"
                  />
                </OreGrid>
                <OreTagInput label="World Tags (OreTagInput)" />
                <OreMultiSelect
                  label="Active Resource Packs (OreMultiSelect)"
                  value={enabledPacks}
                  onChange={setEnabledPacks}
                  options={[
                    { value: 'ore-ui', label: 'Bedrock OreUI Core', icon: <OreIcon name="command-block" size={16} /> },
                    { value: 'classic-sfx', label: 'Classic UI Sounds', icon: <OreIcon name="note-block" size={16} /> },
                    { value: 'dark-glass', label: 'Deepslate Dark Glass', icon: <OreIcon name="shulker-box" size={16} /> },
                    { value: 'lush-biomes', label: 'Lush Biomes Sky', icon: <OreIcon name="overworld" size={16} /> },
                    { value: 'redstone-hud', label: 'Redstone Power HUD', icon: <OreIcon name="redstone-lamp" size={16} /> },
                  ]}
                />
                <OreGrid columns={3} gap={8}>
                  <OreSelect
                    size="sm"
                    label="Select SM"
                    value={difficulty}
                    onChange={setDifficulty}
                    options={[
                      { value: 'peaceful', label: 'Peaceful' },
                      { value: 'easy', label: 'Easy' },
                      { value: 'normal', label: 'Normal' },
                      { value: 'hard', label: 'Hard' },
                    ]}
                  />
                  <OreSelect
                    size="md"
                    label="Select MD"
                    value={difficulty}
                    onChange={setDifficulty}
                    options={[
                      { value: 'peaceful', label: 'Peaceful', description: 'No hostile mobs' },
                      { value: 'easy', label: 'Easy', description: 'Reduced damage' },
                      { value: 'normal', label: 'Normal', description: 'Standard survival' },
                      { value: 'hard', label: 'Hard', description: 'Maximum threat' },
                    ]}
                  />
                  <OreSelect
                    size="lg"
                    label="Select LG"
                    value={difficulty}
                    onChange={setDifficulty}
                    options={[
                      { value: 'peaceful', label: 'Peaceful', description: 'No hostile mobs' },
                      { value: 'easy', label: 'Easy', description: 'Reduced damage' },
                      { value: 'normal', label: 'Normal', description: 'Standard survival' },
                      { value: 'hard', label: 'Hard', description: 'Maximum threat' },
                    ]}
                  />
                </OreGrid>
              </OreStack>
            </OreWindow>

            <OreWindow title="OreTextarea & OreDropzone (Pack Uploader)" variant="elevated">
              <OreStack gap={12}>
                <OreGrid columns={2} gap={10}>
                  <OreTextarea
                    label="Server MOTD"
                    defaultValue="Welcome to OreWidget SMP!"
                    hint="Shown in server browser"
                    rows={2}
                  />
                  <OreTextarea
                    label="JSON Manifest Error"
                    defaultValue='{"format_version": 2'
                    error="Unexpected end of JSON input"
                    rows={2}
                  />
                </OreGrid>
                <OreDropzone />
              </OreStack>
            </OreWindow>
          </OreStack>

          {/* Right Column: Game-Native Pickers, Checkboxes, BOTH Radio Variants */}
          <OreWindow title="OreColorPicker · OreRating · OreKeybindInput · OreCheckbox · OreRadioGroup" variant="elevated">
            <OreStack gap={14}>
              <OreColorPicker
                label="Banner / Beacon Dye Swatch (16 Official MC Dyes + Hex)"
                value={bannerDye}
                onChange={setBannerDye}
              />
              <OreDivider />
              <OreStack direction="row" gap={18} wrap align="center">
                <OreRating label="Star Rating (MD)" value={packRating} onChange={setPackRating} />
                <OreRating label="Hearts (SM)" icon="heart" size="sm" defaultValue={3} />
                <OreRating label="Hero Stars (LG)" size="lg" defaultValue={5} />
              </OreStack>
              <OreDivider />
              <OreStack gap={8}>
                <OreKeybindInput label="Open Inventory (MD)" description="Click cap & press any key (Backspace unbinds)" defaultValue="E" />
                <OreKeybindInput size="sm" label="Sprint / Boost (SM)" defaultValue="CTRL + W" />
              </OreStack>
              <OreDivider />
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 8 }}>
                  OreCheckbox (SM · MD · LG Indeterminate · Unchecked · Disabled)
                </div>
                <OreStack direction="row" gap={14} wrap align="center">
                  <OreCheckbox size="sm" defaultChecked label="SM" />
                  <OreCheckbox size="md" defaultChecked label="MD" />
                  <OreCheckbox size="lg" indeterminate label="LG Mixed" />
                  <OreCheckbox label="Off" />
                  <OreCheckbox disabled label="Locked" />
                </OreStack>
              </div>
              <OreDivider />
              {/* RadioGroup Variant 1: Classic List */}
              <OreRadioGroup
                label="Chat Visibility (List Variant)"
                variant="list"
                value={chatFilter}
                onChange={setChatFilter}
                options={[
                  { value: 'all', label: 'Shown (All Players)', description: 'Receive global chat & system messages' },
                  { value: 'friends', label: 'Friends & Party Only', description: 'Hide messages from non-friends' },
                  { value: 'muted', label: 'Hidden (Commands Only)', description: 'Mute all player chat' },
                ]}
              />
              {/* RadioGroup Variant 2: Cards */}
              <OreRadioGroup
                label="World Type (Card Variant)"
                variant="cards"
                direction="horizontal"
                value={worldType}
                onChange={setWorldType}
                options={[
                  { value: 'infinite', label: 'Infinite', description: 'Endless biomes', icon: <OreIcon name="overworld" size={20} /> },
                  { value: 'flat', label: 'Flat', description: 'Redstone sandbox', icon: <OreIcon name="construction" size={20} /> },
                  { value: 'old', label: 'Classic', description: '256×256 border', icon: <OreIcon name="compass" size={20} /> },
                ]}
              />
            </OreStack>
          </OreWindow>
        </OreGrid>
      </OreStack>
    </OreSurface>
  );
}
