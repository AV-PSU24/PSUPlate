import { StatusBar } from 'expo-status-bar';
import { useMemo, useState, type ReactNode } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const colors = {
  navy: '#001E44',
  blue: '#1E407C',
  blueSoft: '#315A99',
  canvas: '#F2F4F7',
  white: '#FFFFFF',
  gray: '#7A8493',
  paleGray: '#D8DEE7',
  green: '#18A957',
  red: '#E52D36',
  orange: '#F59B0B',
};

type Tab = 'profile' | 'log' | 'calendar';
type Food = {
  id: string;
  name: string;
  hall: string;
  place: string;
  serving: string;
  calories: number;
};

const initialLog: Food[] = [
  { id: 'eggs', name: 'Scrambled Eggs', hall: 'North', place: 'Warnock Commons', serving: '2 eggs', calories: 140 },
  { id: 'toast', name: 'French Toast', hall: 'North', place: 'Warnock Commons', serving: '2 slices', calories: 310 },
  { id: 'chicken', name: 'Grilled Chicken Breast', hall: 'East', place: 'Findlay Commons', serving: '4 oz', calories: 185 },
  { id: 'rice', name: 'Steamed Brown Rice', hall: 'East', place: 'Findlay Commons', serving: '1 cup', calories: 215 },
  { id: 'salad', name: 'Caesar Salad', hall: 'East', place: 'Findlay Commons', serving: '1 bowl', calories: 290 },
  { id: 'soup', name: 'Egg Drop Soup', hall: 'Pollock', place: 'Pollock Dining', serving: '1 cup', calories: 80 },
  { id: 'pasta', name: 'Pasta Marinara', hall: 'East', place: 'Findlay Commons', serving: '1 cup', calories: 320 },
];

const catalog: Food[] = [
  { id: 'acai-1', name: 'Nutella My Berry Acai Bowl', hall: 'East', place: 'Bowls', serving: '1 bowl', calories: 610 },
  { id: 'acai-2', name: 'Tropical Acai Bowl', hall: 'East', place: 'Bowls', serving: '1 bowl', calories: 480 },
  { id: 'chicken-2', name: 'Grilled Chicken Breast', hall: 'East', place: 'Findlay Commons', serving: '4 oz', calories: 185 },
  { id: 'pasta-2', name: 'Pasta Marinara', hall: 'East', place: 'Findlay Commons', serving: '1 cup', calories: 320 },
  { id: 'pho', name: 'Chicken Pho', hall: 'South', place: 'Redifer Commons', serving: '1 bowl', calories: 450 },
];

const halls = [
  { name: 'East Halls', places: ['Bowls', 'Findlay Commons', 'Create Your Own'] },
  { name: 'North Halls', places: ['Warnock Commons', 'On-a-Roll'] },
  { name: 'South Halls', places: ['Redifer Commons', 'South Food District'] },
  { name: 'West Halls', places: ['Waring Commons', 'The Nittany Lion Inn'] },
  { name: 'Pollock Halls', places: ['Pollock Dining', 'Big Onion'] },
];

function Circle({ value, label, tone = colors.green, small = false }: { value: string; label?: string; tone?: string; small?: boolean }) {
  return (
    <View style={[styles.circle, small ? styles.circleSmall : styles.circleLarge, { borderColor: tone }]}>
      <Text style={[small ? styles.circleSmallText : styles.circleLargeText, { color: tone }]}>{value}</Text>
      {label ? <Text style={styles.circleLabel}>{label}</Text> : null}
    </View>
  );
}

function TopHeader({ title, subtitle, back, onBack, right }: { title: string; subtitle?: string; back?: boolean; onBack?: () => void; right?: ReactNode }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerRow}>
        <Pressable disabled={!back} onPress={onBack} style={[styles.headerIcon, !back && styles.headerIconBlank]}>
          {back ? <Text style={styles.headerIconText}>‹</Text> : null}
        </Pressable>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>{title}</Text>
          {subtitle ? <Text style={styles.headerSubtitle}>{subtitle}</Text> : null}
        </View>
        <View style={styles.headerIcon}>{right ?? <Text style={styles.headerIconText}>›</Text>}</View>
      </View>
    </View>
  );
}

function Card({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

function Chevron() { return <Text style={styles.chevron}>›</Text>; }

function BottomNav({ active, onTab, onAdd }: { active: Tab; onTab: (tab: Tab) => void; onAdd: () => void }) {
  const item = (tab: Tab, icon: string, label: string) => (
    <Pressable onPress={() => onTab(tab)} style={[styles.tab, active === tab && styles.tabActive]}>
      <Text style={[styles.tabIcon, active === tab && styles.tabTextActive]}>{icon}</Text>
      <Text style={[styles.tabText, active === tab && styles.tabTextActive]}>{label}</Text>
    </Pressable>
  );
  return (
    <View style={styles.nav}>
      {item('profile', '♙', 'Profile')}
      {item('log', '▣', 'Log')}
      {item('calendar', '▦', 'Calendar')}
      <Pressable accessibilityLabel="Find food" onPress={onAdd} style={styles.addButton}><Text style={styles.addButtonText}>＋</Text></Pressable>
    </View>
  );
}

function LogScreen({ log, onDelete, dayOffset, onDateChange }: { log: Food[]; onDelete: (id: string) => void; dayOffset: number; onDateChange: (delta: number) => void }) {
  const calories = log.reduce((total, food) => total + food.calories, 0);
  const remaining = 2000 - calories;
  const dates = [
    { title: 'Wednesday', label: 'Wednesday, July 22, 2026' },
    { title: 'Today', label: 'Thursday, July 23, 2026' },
    { title: 'Friday', label: 'Friday, July 24, 2026' },
  ];
  const date = dates[dayOffset + 1];
  return (
    <View style={styles.screen}>
      <TopHeader title={date.title} subtitle={date.label} back onBack={() => onDateChange(-1)} right={<Pressable onPress={() => onDateChange(1)} style={styles.headerIcon}><Text style={styles.headerIconText}>›</Text></Pressable>} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={styles.mainRing}>
              <View style={styles.mainRingInner}>
                <Text style={styles.caloriesNumber}>{calories.toLocaleString()}</Text>
                <Text style={styles.caloriesTarget}>/ 2,000 cal</Text>
                <View style={styles.remainingPill}><Text style={styles.remainingText}>{remaining >= 0 ? `${remaining} remaining` : `${Math.abs(remaining)} over`}</Text></View>
              </View>
            </View>
            <View style={styles.macroColumn}>
              <Macro value="71%" number="178" target="/250g Carbs" tone={colors.blue} />
              <Macro value="57%" number="85" target="/150g Protein" tone={colors.green} />
              <Macro value="86%" number="56" target="/65g Fat" tone={colors.orange} />
            </View>
          </View>
        </Card>
        <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>Today’s Foods</Text><Text style={styles.sectionCount}>{log.length} items</Text></View>
        <Card style={styles.foodCard}>
          {log.map((food, index) => <FoodRow key={food.id} food={food} last={index === log.length - 1} onDelete={() => onDelete(food.id)} />)}
        </Card>
      </ScrollView>
    </View>
  );
}

function Macro({ value, number, target, tone }: { value: string; number: string; target: string; tone: string }) {
  return <View style={styles.macroRow}><Circle value={value} small tone={tone} /><Text style={[styles.macroNumber, { color: tone }]}>{number}</Text><Text style={styles.macroTarget}>{target}</Text></View>;
}

function FoodRow({ food, last, onDelete }: { food: Food; last?: boolean; onDelete?: () => void }) {
  return (
    <View style={[styles.foodRow, !last && styles.foodRowDivider]}>
      <View style={styles.foodInfo}><Text style={styles.foodName}>{food.name}</Text><Text style={styles.foodMeta}>{food.hall} · {food.place} · {food.serving}</Text></View>
      <Text style={styles.foodCalories}>{food.calories} cal</Text>
      {onDelete ? <Pressable onPress={onDelete} style={styles.delete}><Text style={styles.deleteText}>⌫</Text></Pressable> : null}
    </View>
  );
}

function ProfileScreen() {
  const row = (label: string, value: string) => <Pressable style={styles.settingRow}><Text style={styles.settingLabel}>{label}</Text><View style={styles.settingValueWrap}><Text style={styles.settingValue}>{value}</Text><Chevron /></View></Pressable>;
  return (
    <View style={styles.screen}>
      <View style={styles.profileHero}><View style={styles.avatar}><Text style={styles.avatarIcon}>♙</Text></View><Text style={styles.profileName}>Alex Johnson</Text><Text style={styles.profileEmail}>adj5024@psu.edu</Text></View>
      <ScrollView contentContainerStyle={styles.profileContent} showsVerticalScrollIndicator={false}>
        <Card><Text style={styles.cardLabel}>PERSONAL INFO</Text>{row('Age', '20 yrs')}{row('Weight', '165 lbs')}{row('Height', "5' 11\"")}{row('Sex', 'Male')}{row('Activity Level', 'Moderately Active')}</Card>
        <Card><Text style={styles.cardLabel}>DAILY TARGETS</Text>{row('Calories', '2,000 kcal')}{row('Carbohydrates', '250 g')}{row('Protein', '150 g')}{row('Fat', '65 g')}</Card>
        <Card><Text style={styles.cardLabel}>MACRO SPLIT</Text><View style={styles.macroSplit}><MacroStat value="250" unit="g" label="Carbs" tone={colors.blue} /><MacroStat value="150" unit="g" label="Protein" tone={colors.green} /><MacroStat value="65" unit="g" label="Fat" tone={colors.orange} /></View></Card>
      </ScrollView>
    </View>
  );
}

function MacroStat({ value, unit, label, tone }: { value: string; unit: string; label: string; tone: string }) {
  return <View style={styles.macroStat}><View style={[styles.macroDot, { backgroundColor: tone }]} /><Text style={styles.macroStatValue}>{value}<Text style={styles.macroStatUnit}>{unit}</Text></Text><Text style={styles.macroStatLabel}>{label}</Text></View>;
}

function CalendarScreen({ onPickDate }: { onPickDate: () => void }) {
  return <View style={styles.screen}><TopHeader title="History" subtitle="Tap a date to view that day" right={<View />} /><ScrollView contentContainerStyle={styles.calendarContent}>
    <View style={styles.legend}><Legend tone={colors.green} label="Goal met" /><Legend tone={colors.red} label="Exceeded" /><Legend tone={colors.paleGray} label="Partial" /><Legend tone={colors.blue} label="Selected" ring /></View>
    <Month title="June 2026" days={30} start={1} selected={false} onPickDate={onPickDate} />
    <Month title="July 2026" days={31} start={3} selected onPickDate={onPickDate} />
  </ScrollView></View>;
}

function Legend({ tone, label, ring }: { tone: string; label: string; ring?: boolean }) { return <View style={styles.legendItem}><View style={[styles.legendDot, ring ? { backgroundColor: colors.white, borderColor: tone, borderWidth: 2 } : { backgroundColor: tone }]} /><Text style={styles.legendText}>{label}</Text></View>; }

function Month({ title, days, start, selected, onPickDate }: { title: string; days: number; start: number; selected?: boolean; onPickDate: () => void }) {
  const dates = [...Array(start).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return <Card style={styles.monthCard}><Text style={styles.monthTitle}>{title}</Text><View style={styles.week}>{['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => <Text key={day} style={styles.weekDay}>{day}</Text>)}</View><View style={styles.dateGrid}>{dates.map((date, i) => {
    if (!date) return <View key={`blank-${i}`} style={styles.dateCell} />;
    const isFuture = selected && date > 23;
    const isRed = (selected && date === 21) || (!selected && [28, 30].includes(date));
    const isGreen = (selected && [14, 15, 17, 18, 22].includes(date)) || (!selected && [25, 27].includes(date));
    const isSelected = selected && date === 23;
    return <Pressable disabled={isFuture} onPress={onPickDate} key={date} style={styles.dateCell}><View style={[styles.dateCircle, isFuture && styles.dateFuture, isRed && { borderColor: colors.red }, isGreen && { borderColor: colors.green }, isSelected && styles.dateSelected]}><Text style={[styles.dateText, isFuture && styles.dateFutureText, isRed && { color: colors.red }, isGreen && { color: colors.green }]}>{date}</Text></View></Pressable>;
  })}</View></Card>;
}

function FindFoodScreen({ onBack, onAdd }: { onBack: () => void; onAdd: (food: Food) => void }) {
  const [hall, setHall] = useState<string | null>(null);
  const [place, setPlace] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const results = useMemo(() => catalog.filter(food => (!hall || food.hall === hall.replace(' Halls', '')) && (!place || food.place === place) && (!query || food.name.toLowerCase().includes(query.toLowerCase()))), [hall, place, query]);
  const goHome = () => { setHall(null); setPlace(null); setQuery(''); };
  const pageTitle = place ? place : hall ? hall : 'Find Food';
  return <View style={styles.screen}><TopHeader title={pageTitle} back onBack={place ? () => setPlace(null) : hall ? () => setHall(null) : onBack} right={<View />} />
    <View style={styles.searchWrap}><Text style={styles.searchIcon}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search Penn State foods..." placeholderTextColor="#A7B4C7" style={styles.search} /></View>
    {(hall || place) && <View style={styles.breadcrumbs}><Pressable onPress={goHome}><Text style={styles.crumb}>Halls</Text></Pressable>{hall ? <><Text style={styles.crumbArrow}>›</Text><Pressable onPress={() => setPlace(null)}><Text style={styles.crumb}>{hall}</Text></Pressable></> : null}{place ? <><Text style={styles.crumbArrow}>›</Text><Text style={styles.crumbCurrent}>{place}</Text></> : null}</View>}
    <ScrollView contentContainerStyle={styles.findContent}>{query || place ? <>{results.map(food => <View key={food.id} style={styles.resultRow}><View style={styles.foodInfo}><Text style={styles.foodName}>{food.name}</Text><Text style={styles.foodMeta}>{food.hall} · {food.place} · {food.serving}</Text></View><View style={styles.resultAction}><Text style={styles.resultCalories}>{food.calories} cal</Text><Pressable onPress={() => onAdd(food)} style={styles.resultAdd}><Text style={styles.resultAddText}>+</Text></Pressable></View></View>)}</> : hall ? <Card>{halls.find(item => item.name === hall)?.places.map((item, index) => { const cyo = item === 'Create Your Own'; return <Pressable disabled={cyo} key={item} onPress={() => setPlace(item)} style={[styles.placeRow, index !== 0 && styles.foodRowDivider, cyo && styles.disabledRow]}><View><Text style={[styles.settingLabel, cyo && styles.disabledText]}>{item}</Text>{cyo ? <Text style={styles.comingSoon}>Coming Soon</Text> : null}</View>{!cyo && <Chevron />}</Pressable>; })}</Card> : <><Text style={styles.cardLabel}>DINING HALLS</Text><Card>{halls.map((item, index) => <Pressable key={item.name} onPress={() => setHall(item.name)} style={[styles.hallRow, index !== 0 && styles.foodRowDivider]}><View><Text style={styles.settingLabel}>{item.name}</Text><Text style={styles.hallSub}>{item.places.length} dining places</Text></View><Chevron /></Pressable>)}</Card></>}</ScrollView>
  </View>;
}

export default function App() {
  const [tab, setTab] = useState<Tab>('log');
  const [findFood, setFindFood] = useState(false);
  const [log, setLog] = useState(initialLog);
  const [toast, setToast] = useState<string | null>(null);
  const [dayOffset, setDayOffset] = useState(0);
  const addFood = (food: Food) => { setLog(current => [...current, food]); setFindFood(false); setTab('log'); setToast(`${food.name} added`); setTimeout(() => setToast(null), 1800); };
  const content = findFood ? <FindFoodScreen onBack={() => setFindFood(false)} onAdd={addFood} /> : tab === 'profile' ? <ProfileScreen /> : tab === 'calendar' ? <CalendarScreen onPickDate={() => { setDayOffset(0); setTab('log'); }} /> : <LogScreen log={log} dayOffset={dayOffset} onDelete={id => setLog(current => current.filter(food => food.id !== id))} onDateChange={delta => setDayOffset(current => Math.max(-1, Math.min(1, current + delta)))} />;
  return <SafeAreaView style={styles.safe}><StatusBar style="light" />{content}{!findFood && <BottomNav active={tab} onTab={setTab} onAdd={() => setFindFood(true)} />}{toast ? <View style={styles.toast}><Text style={styles.toastText}>✓ {toast}</Text></View> : null}</SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.navy }, screen: { flex: 1, backgroundColor: colors.canvas }, header: { backgroundColor: colors.navy, paddingTop: 10, paddingBottom: 18 }, headerRow: { flexDirection: 'row', alignItems: 'center', minHeight: 56, paddingHorizontal: 18 }, headerIcon: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: '#12345F' }, headerIconBlank: { backgroundColor: 'transparent' }, headerIconText: { color: colors.white, fontSize: 33, fontWeight: '300', lineHeight: 36 }, headerTitleWrap: { flex: 1, alignItems: 'center' }, headerTitle: { color: colors.white, fontWeight: '800', fontSize: 21 }, headerSubtitle: { color: '#9CC9FF', fontSize: 14, marginTop: 2 }, content: { padding: 16, paddingBottom: 98 }, card: { backgroundColor: colors.white, borderRadius: 17, shadowColor: '#001E44', shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2, overflow: 'hidden' }, summaryCard: { padding: 20, marginBottom: 16 }, summaryRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, mainRing: { height: 148, width: 148, borderRadius: 74, borderWidth: 13, borderColor: colors.green, alignItems: 'center', justifyContent: 'center' }, mainRingInner: { alignItems: 'center' }, caloriesNumber: { color: colors.navy, fontSize: 25, fontWeight: '800' }, caloriesTarget: { color: colors.gray, fontSize: 13, marginTop: 1 }, remainingPill: { backgroundColor: '#E0F7E9', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, marginTop: 8 }, remainingText: { color: colors.green, fontSize: 12, fontWeight: '700' }, macroColumn: { gap: 13, width: 180 }, macroRow: { flexDirection: 'row', alignItems: 'center', gap: 7 }, circle: { alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderRadius: 999 }, circleSmall: { width: 46, height: 46 }, circleLarge: { width: 70, height: 70 }, circleSmallText: { fontSize: 11, fontWeight: '800' }, circleLargeText: { fontSize: 16, fontWeight: '800' }, circleLabel: { color: colors.gray, fontSize: 9 }, macroNumber: { fontSize: 16, fontWeight: '800' }, macroTarget: { color: colors.gray, fontSize: 13 }, sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }, sectionTitle: { color: colors.navy, fontSize: 17, fontWeight: '800' }, sectionCount: { color: colors.gray, fontSize: 14 }, foodCard: { marginBottom: 8 }, foodRow: { minHeight: 63, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15 }, foodRowDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#E1E5EB' }, foodInfo: { flex: 1, paddingRight: 8 }, foodName: { color: colors.navy, fontSize: 15, fontWeight: '700' }, foodMeta: { color: colors.gray, fontSize: 12, marginTop: 3 }, foodCalories: { color: colors.blue, fontSize: 15, fontWeight: '800', marginRight: 10 }, delete: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#FFF0F1', alignItems: 'center', justifyContent: 'center' }, deleteText: { color: '#FF7A81', fontSize: 15 }, nav: { height: 64, backgroundColor: colors.navy, flexDirection: 'row', paddingHorizontal: 20, position: 'relative' }, tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 1 }, tabActive: { borderTopWidth: 2, borderTopColor: colors.blueSoft }, tabIcon: { color: '#7791B3', fontSize: 21 }, tabText: { color: '#7791B3', fontSize: 11, fontWeight: '700' }, tabTextActive: { color: colors.white }, addButton: { position: 'absolute', left: '50%', marginLeft: -28, top: -26, width: 56, height: 56, borderRadius: 28, backgroundColor: '#244F94', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.navy }, addButtonText: { color: colors.white, fontSize: 34, fontWeight: '300', marginTop: -2 }, profileHero: { backgroundColor: colors.navy, alignItems: 'center', paddingTop: 18, paddingBottom: 38 }, avatar: { height: 80, width: 80, borderRadius: 40, backgroundColor: '#244F94', alignItems: 'center', justifyContent: 'center', marginBottom: 15 }, avatarIcon: { color: colors.white, fontSize: 45 }, profileName: { color: colors.white, fontSize: 21, fontWeight: '800' }, profileEmail: { color: '#9CC9FF', fontSize: 15, marginTop: 2 }, profileContent: { padding: 15, gap: 15, marginTop: -15, paddingBottom: 90 }, cardLabel: { color: colors.gray, fontSize: 12, fontWeight: '800', letterSpacing: 0.4, paddingHorizontal: 15, paddingTop: 20, paddingBottom: 14 }, settingRow: { minHeight: 45, paddingHorizontal: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: StyleSheet.hairlineWidth, borderColor: '#E1E5EB' }, settingLabel: { color: colors.navy, fontSize: 15, fontWeight: '600' }, settingValueWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 }, settingValue: { color: colors.gray, fontSize: 15 }, chevron: { color: '#C4CCD7', fontSize: 25, lineHeight: 25 }, macroSplit: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 18 }, macroStat: { alignItems: 'center', width: 80 }, macroDot: { width: 12, height: 12, borderRadius: 6, marginBottom: 9 }, macroStatValue: { color: colors.navy, fontSize: 22, fontWeight: '800' }, macroStatUnit: { color: colors.gray, fontSize: 13, fontWeight: '600' }, macroStatLabel: { color: colors.gray, fontSize: 13, marginTop: 4 }, calendarContent: { paddingBottom: 88 }, legend: { height: 42, backgroundColor: colors.white, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginBottom: 16 }, legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 }, legendDot: { width: 10, height: 10, borderRadius: 5 }, legendText: { color: colors.gray, fontSize: 12 }, monthCard: { marginHorizontal: 15, marginBottom: 15, padding: 15 }, monthTitle: { color: colors.navy, fontSize: 17, fontWeight: '800', marginBottom: 10 }, week: { flexDirection: 'row', marginBottom: 8 }, weekDay: { width: '14.285%', color: colors.gray, fontSize: 12, fontWeight: '700', textAlign: 'center' }, dateGrid: { flexDirection: 'row', flexWrap: 'wrap' }, dateCell: { width: '14.285%', alignItems: 'center', marginBottom: 10 }, dateCircle: { width: 38, height: 38, borderRadius: 19, borderWidth: 3, borderColor: colors.paleGray, alignItems: 'center', justifyContent: 'center' }, dateText: { color: colors.navy, fontSize: 13, fontWeight: '700' }, dateFuture: { borderStyle: 'dotted', borderColor: '#E1E6ED' }, dateFutureText: { color: '#C9D0DA' }, dateSelected: { borderColor: colors.blue, shadowColor: colors.blue, shadowOpacity: 0.35, shadowRadius: 4, shadowOffset: { width: 0, height: 1 } }, searchWrap: { height: 56, backgroundColor: colors.navy, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', paddingBottom: 10 }, search: { flex: 1, height: 40, backgroundColor: '#284C7B', borderRadius: 21, paddingHorizontal: 12, color: colors.white, fontSize: 15 }, searchIcon: { position: 'absolute', zIndex: 1, left: 32, top: 13, color: '#A6CEF7', fontSize: 21 }, breadcrumbs: { backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 18, paddingVertical: 11 }, crumb: { color: colors.blue, fontWeight: '700', fontSize: 13 }, crumbCurrent: { color: colors.navy, fontWeight: '700', fontSize: 13 }, crumbArrow: { color: colors.gray }, findContent: { padding: 15, gap: 12 }, hallRow: { minHeight: 71, paddingHorizontal: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, hallSub: { color: colors.gray, fontSize: 13, marginTop: 2 }, placeRow: { minHeight: 64, paddingHorizontal: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, disabledRow: { backgroundColor: '#F8F9FB' }, disabledText: { color: colors.gray }, comingSoon: { color: colors.orange, fontSize: 12, fontWeight: '800', marginTop: 3 }, resultRow: { minHeight: 76, backgroundColor: colors.white, borderRadius: 15, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', shadowColor: '#001E44', shadowOpacity: 0.06, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 1 }, resultAction: { alignItems: 'flex-end', gap: 6 }, resultCalories: { color: colors.blue, fontWeight: '800' }, resultAdd: { width: 29, height: 29, backgroundColor: colors.blue, borderRadius: 15, alignItems: 'center', justifyContent: 'center' }, resultAddText: { color: colors.white, fontSize: 23, lineHeight: 27 }, toast: { position: 'absolute', bottom: 82, alignSelf: 'center', backgroundColor: colors.navy, paddingHorizontal: 18, paddingVertical: 11, borderRadius: 22 }, toastText: { color: colors.white, fontWeight: '700' },
});
