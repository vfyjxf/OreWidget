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
import { useI18n } from '../i18n';

export function ControlsAndFormsTab() {
  const { bi } = useI18n();
  const toast = useOreToast();
  const [masterVol, setMasterVol] = useState(80);
  const [renderDist, setRenderDist] = useState(16);
  const [fovStep, setFovStep] = useState(70);
  const [dangerLimit, setDangerLimit] = useState(60);
  const [oreDepthRange, setOreDepthRange] = useState<[number, number]>([-48, 16]);
  const [spawnRange, setSpawnRange] = useState<[number, number]>([24, 96]);
  const [tickRate, setTickRate] = useState(20);
  const [maxEntities, setMaxEntities] = useState(128);
  const [buyoutPrice, setBuyoutPrice] = useState<number | undefined>(42.5);
  const [sleepPct, setSleepPct] = useState(50);
  const [difficulty, setDifficulty] = useState<'peaceful' | 'easy' | 'normal' | 'hard'>('normal');
  const [biomePick, setBiomePick] = useState<'overworld' | 'nether' | 'end' | 'ocean' | 'lush'>('overworld');
  const [worldType, setWorldType] = useState<'infinite' | 'flat' | 'old'>('infinite');
  const [chatFilter, setChatFilter] = useState<'all' | 'friends' | 'muted'>('all');
  const [bannerDye, setBannerDye] = useState('#3C8527');
  const [enabledPacks, setEnabledPacks] = useState<string[]>(['ore-ui', 'classic-sfx']);
  const [packRating, setPackRating] = useState(4);
  const [searchSeed, setSearchSeed] = useState('-48291044312');

  const difficultyOptions = [
    { value: 'peaceful' as const, label: bi('和平', 'Peaceful'), description: bi('无敌对生物', 'No hostile mobs') },
    { value: 'easy' as const, label: bi('简单', 'Easy'), description: bi('较低伤害', 'Reduced damage') },
    { value: 'normal' as const, label: bi('普通', 'Normal'), description: bi('标准难度', 'Standard') },
    { value: 'hard' as const, label: bi('困难', 'Hard'), description: bi('最高伤害', 'Maximum threat') },
  ];

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={18}>
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreFieldset legend={bi('开关 (OreSwitch)', 'Switches (OreSwitch)')} icon={<OreIcon name="redstone-lamp" size={18} />}>
            <OreFormRow label={bi('紧凑尺寸', 'Compact')} description="XS / SM">
              <OreStack direction="row" gap={12} align="center">
                <OreSwitch size="xs" defaultChecked aria-label="XS" />
                <OreSwitch size="sm" defaultChecked aria-label="SM" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label={bi('标准与大号', 'Standard & Large')} description="MD / LG">
              <OreStack direction="row" gap={12} align="center">
                <OreSwitch size="md" defaultChecked aria-label="MD" />
                <OreSwitch size="lg" variant="gold" defaultChecked aria-label="LG" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label={bi('平轨样式', 'Flush')} description="SM / MD / LG">
              <OreStack direction="row" gap={10} align="center">
                <OreSwitch shape="flush" size="sm" defaultChecked aria-label="Flush SM" />
                <OreSwitch shape="flush" size="md" variant="realms" defaultChecked aria-label="Flush MD" />
                <OreSwitch shape="flush" size="lg" variant="redstone" defaultChecked aria-label="Flush LG" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label={bi('带标签轨道', 'Labeled')} description="ON / OFF">
              <OreStack direction="row" gap={10} align="center">
                <OreSwitch shape="labeled" defaultChecked aria-label="Labeled" />
                <OreSwitch shape="labeled" variant="gold" onLabel={bi('昼', 'DAY')} offLabel={bi('夜', 'NITE')} defaultChecked={false} aria-label="Day Night" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label={bi('翘板与特殊状态', 'Rocker & States')} description={bi('翘板 / 极限 / 锁定', 'Lever / Hardcore / Locked')}>
              <OreStack direction="row" gap={10} align="center" wrap>
                <OreSwitch shape="lever" defaultChecked onLabel={bi('是', 'YES')} offLabel={bi('否', 'NO')} aria-label="Lever" />
                <OreSwitch variant="hardcore" defaultChecked thumbIcon={<OreIcon name="hardcore-heart" size={14} />} aria-label="Hardcore" />
                <OreSwitch locked checked={false} aria-label="Locked" />
              </OreStack>
            </OreFormRow>
            <OreFormRow label={bi('徽章组合', 'Badge')} description={bi('图标砖块 + 开关', 'Icon brick + switch')}>
              <OreStack direction="row" gap={10} align="center" wrap>
                <OreSwitch
                  size="sm"
                  defaultChecked
                  aria-label="Chest Switch"
                  badge={(on) => <OreIcon name={on ? 'chest' : 'chest-dim'} size={14} />}
                />
                <OreSwitch
                  size="md"
                  variant="realms"
                  defaultChecked
                  aria-label="Realms Switch"
                  badge={<OreIcon name="nether-portal" size={16} />}
                />
              </OreStack>
            </OreFormRow>
          </OreFieldset>

          <OreWindow title={bi('滑块与数值', 'Sliders & Numbers')} variant="elevated">
            <OreStack gap={13}>
              <OreSlider
                size="sm"
                tone="accent"
                label={bi('主音量', 'Master Volume')}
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
                label={bi('渲染距离', 'Render Distance')}
                min={4}
                max={32}
                step={4}
                value={renderDist}
                onChange={setRenderDist}
                formatValue={(v) => bi(`${v} 区块`, `${v} Chunks`)}
              />
              <OreSlider
                size="lg"
                tone="gold"
                showSteppers
                label={bi('视野范围', 'FOV')}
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
                label={bi('爆炸半径上限', 'Blast Limit')}
                min={0}
                max={100}
                step={10}
                value={dangerLimit}
                onChange={setDangerLimit}
                formatValue={(v) => bi(`${v} 格`, `${v} Blocks`)}
              />
              <OreGrid columns={2} gap={10}>
                <OreRangeSlider
                  size="sm"
                  tone="realms"
                  label={bi('矿石高度范围', 'Ore Y-Range')}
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
                  label={bi('刷新半径', 'Spawn Radius')}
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
              <OreGrid columns={2} gap={8}>
                <OreNumberInput size="sm" label={bi('刻速率', 'Tick Rate')} min={1} max={200} value={tickRate} onChange={setTickRate} unit="tps" />
                <OreNumberInput size="sm" label={bi('实体上限', 'Max Mobs')} min={10} max={500} step={8} value={maxEntities} onChange={setMaxEntities} />
                <OreNumberInput
                  size="sm"
                  allowEmpty
                  controls={false}
                  clearable
                  selectOnFocus
                  align="right"
                  min={0}
                  precision={2}
                  label={bi('外购单价（可留空）', 'Buyout (Optional)')}
                  placeholder={bi('留空按自制', 'Optional')}
                  value={buyoutPrice}
                  onChange={setBuyoutPrice}
                  suffix={<OreIcon name="minecoin" size={14} />}
                />
                <OreCounterStepper size="sm" label={bi('跳过夜晚比例', 'Sleep %')} min={0} max={100} step={10} suffix="%" value={sleepPct} onChange={setSleepPct} />
              </OreGrid>
            </OreStack>
          </OreWindow>
        </OreGrid>

        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreStack gap={16}>
            <OreWindow title={bi('输入框与选择器', 'Inputs & Selects')} variant="elevated">
              <OreStack gap={14}>
                <OreCommandInput
                  label={bi('指令输入', 'Command Input')}
                  onSubmit={(cmd) =>
                    toast.push({ variant: 'goal', eyebrow: bi('已执行', 'Executed'), title: cmd, iconSrc: ORE_ITEM_SPRITE_ASSETS['redstone'] })
                  }
                />
                <OreGrid columns={3} gap={8}>
                  <OreInput size="sm" label="SM" defaultValue={bi('小号', 'Small')} />
                  <OreInput size="md" label="MD" defaultValue={bi('中号', 'Medium')} />
                  <OreInput size="lg" label="LG" defaultValue={bi('大号', 'Large')} />
                </OreGrid>
                <OreGrid columns={2} gap={8}>
                  <OreInput
                    label={bi('世界种子', 'World Seed')}
                    prefixIcon={<OreIcon name="compass" size={16} />}
                    value={searchSeed}
                    onChange={(e) => setSearchSeed(e.target.value)}
                    clearable
                    onClear={() => setSearchSeed('')}
                    hint={bi('数字或文本种子', 'Numeric or text seed')}
                  />
                  <OreInput
                    label={bi('端口校验', 'Port Validation')}
                    defaultValue="99999"
                    error={bi('端口需在 1024–65535 之间', 'Port must be 1024–65535')}
                  />
                </OreGrid>
                <OreTagInput label={bi('标签输入', 'Tags')} />
                <OreMultiSelect
                  label={bi('已启用资源包', 'Resource Packs')}
                  value={enabledPacks}
                  onChange={setEnabledPacks}
                  options={[
                    { value: 'ore-ui', label: 'OreUI Core', icon: <OreIcon name="command-block" size={16} /> },
                    { value: 'classic-sfx', label: bi('经典音效', 'Classic SFX'), icon: <OreIcon name="note-block" size={16} /> },
                    { value: 'dark-glass', label: bi('深板岩玻璃', 'Dark Glass'), icon: <OreIcon name="shulker-box" size={16} /> },
                    { value: 'lush-biomes', label: bi('茂盛天空', 'Lush Sky'), icon: <OreIcon name="overworld" size={16} /> },
                  ]}
                />
                <OreGrid columns={3} gap={8}>
                  <OreSelect size="sm" label={bi('难度 SM', 'Select SM')} value={difficulty} onChange={setDifficulty} options={difficultyOptions.map(({ value, label }) => ({ value, label }))} />
                  <OreSelect size="md" label={bi('难度 MD', 'Select MD')} value={difficulty} onChange={setDifficulty} options={difficultyOptions} />
                  <OreSelect size="lg" label={bi('难度 LG', 'Select LG')} value={difficulty} onChange={setDifficulty} options={difficultyOptions} />
                </OreGrid>
                <OreSelect
                  size="sm"
                  searchable
                  minMenuWidth={280}
                  label={bi('可搜索图标下拉 (Portal)', 'Searchable Icon Select (Portal)')}
                  searchPlaceholder={bi('筛选群系或维度...', 'Filter biome or dimension...')}
                  emptyText={bi('无匹配项', 'No matches')}
                  value={biomePick}
                  onChange={setBiomePick}
                  options={[
                    { value: 'overworld', label: bi('主世界平原', 'Overworld Plains'), description: 'overworld', icon: <OreIcon name="overworld" size={18} /> },
                    { value: 'nether', label: bi('下界荒地', 'Nether Wastes'), description: 'the_nether', icon: <OreIcon name="nether-portal" size={18} /> },
                    { value: 'end', label: bi('末地高地', 'End Highlands'), description: 'the_end', icon: <OreIcon name="challenge" size={18} /> },
                    { value: 'ocean', label: bi('暖水海洋', 'Warm Ocean'), description: 'ocean', icon: <OreIcon name="compass" size={18} /> },
                    { value: 'lush', label: bi('繁茂洞穴', 'Lush Caves'), description: 'lush_caves', icon: <OreIcon name="nature" size={18} /> },
                  ]}
                />
              </OreStack>
            </OreWindow>

            <OreWindow title={bi('多行文本与上传区', 'Textarea & Dropzone')} variant="elevated">
              <OreStack gap={12}>
                <OreGrid columns={2} gap={10}>
                  <OreTextarea label={bi('服务器标语', 'Server MOTD')} defaultValue={bi('欢迎来到生存服务器', 'Welcome to Survival SMP')} rows={2} />
                  <OreTextarea label={bi('配置校验', 'JSON Check')} defaultValue='{"format_version": 2' error={bi('JSON 格式错误', 'Invalid JSON')} rows={2} />
                </OreGrid>
                <OreDropzone />
              </OreStack>
            </OreWindow>
          </OreStack>

          <OreWindow title={bi('拾色、评分、快捷键与勾选', 'Pickers, Keybind & Checks')} variant="elevated">
            <OreStack gap={14}>
              <OreColorPicker label={bi('染料拾色器', 'Dye Color Picker')} value={bannerDye} onChange={setBannerDye} />
              <OreDivider />
              <OreStack direction="row" gap={18} wrap align="center">
                <OreRating label={bi('星级', 'Stars')} value={packRating} onChange={setPackRating} />
                <OreRating label={bi('心形', 'Hearts')} icon="heart" size="sm" defaultValue={3} />
                <OreRating label={bi('大号', 'Large')} size="lg" defaultValue={5} />
              </OreStack>
              <OreDivider />
              <OreStack gap={8}>
                <OreKeybindInput label={bi('打开背包', 'Open Inventory')} description={bi('点击后按任意键录入', 'Click and press a key')} defaultValue="E" />
                <OreKeybindInput size="sm" label={bi('疾跑', 'Sprint')} defaultValue="CTRL + W" />
              </OreStack>
              <OreDivider />
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 8 }}>{bi('复选框', 'Checkbox')}</div>
                <OreStack direction="row" gap={14} wrap align="center">
                  <OreCheckbox size="sm" defaultChecked label="SM" />
                  <OreCheckbox size="md" defaultChecked label="MD" />
                  <OreCheckbox size="lg" indeterminate label={bi('半选', 'Mixed')} />
                  <OreCheckbox label={bi('未选', 'Off')} />
                  <OreCheckbox disabled label={bi('禁用', 'Disabled')} />
                </OreStack>
              </div>
              <OreDivider />
              <OreRadioGroup
                label={bi('聊天显示', 'Chat Visibility')}
                variant="list"
                value={chatFilter}
                onChange={setChatFilter}
                options={[
                  { value: 'all', label: bi('全部显示', 'All Players'), description: bi('显示玩家聊天与系统通知', 'Chat and system messages') },
                  { value: 'friends', label: bi('仅好友', 'Friends Only'), description: bi('屏蔽陌生人消息', 'Hide non-friend messages') },
                  { value: 'muted', label: bi('隐藏', 'Hidden'), description: bi('仅保留指令输出', 'Commands only') },
                ]}
              />
              <OreRadioGroup
                label={bi('世界类型', 'World Type')}
                variant="cards"
                direction="horizontal"
                value={worldType}
                onChange={setWorldType}
                options={[
                  { value: 'infinite', label: bi('无限', 'Infinite'), description: bi('标准地形', 'Standard'), icon: <OreIcon name="overworld" size={20} /> },
                  { value: 'flat', label: bi('超平坦', 'Flat'), description: bi('测试建造', 'Sandbox'), icon: <OreIcon name="construction" size={20} /> },
                  { value: 'old', label: bi('有限', 'Classic'), description: '256×256', icon: <OreIcon name="compass" size={20} /> },
                ]}
              />
            </OreStack>
          </OreWindow>
        </OreGrid>
      </OreStack>
    </OreSurface>
  );
}
