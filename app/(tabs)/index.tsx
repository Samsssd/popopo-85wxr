import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Pressable, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '@/components/Text';
import { ExpressScreen } from '@/components/ExpressScreen';
import Colors from '@/constants/Colors';
import { Svg, Defs, RadialGradient as SvgRadialGradient, Stop, Circle, Rect, Path, G, ClipPath, Ellipse } from 'react-native-svg';
import Animated, { useAnimatedStyle, useAnimatedProps, withTiming, withRepeat, withDelay, useSharedValue, withSequence, interpolate } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

type IconName = keyof typeof Ionicons.glyphMap;

const STORIES = [
  { title: 'La naissance de Kirikou', duration: '8 min', age: '3-6 ans', accent: '#E65100', glyph: 'book' },
  { title: 'Le fétiche maléfique', duration: '12 min', age: '7-10 ans', accent: '#BF360C', glyph: 'flame' },
  { title: 'Kirikou et la hyène', duration: '10 min', age: '3-6 ans', accent: '#F57F17', glyph: 'paw' },
  { title: 'Le baobab magique', duration: '9 min', age: '7-10 ans', accent: '#6B3410', glyph: 'leaf' },
] as const;

const ACTIVITIES = [
  { icon: 'paw' as IconName, label: 'Animaux', subtitle: 'Reconnaître la faune', color: '#D4A04C' },
  { icon: 'leaf' as IconName, label: 'Plantes', subtitle: 'Découvrir la flore', color: '#8D6E63' },
  { icon: 'color-palette' as IconName, label: 'Couleurs', subtitle: 'Teintes de savane', color: '#E65100' },
  { icon: 'musical-notes' as IconName, label: 'Sons', subtitle: 'Bruits et rythmes', color: '#BF360C' },
] as const;

const AnimalCard = ({ animal, idx }: { animal: { name: string; habitat: string; color: string }; idx: number }) => {
  const [revealed, setRevealed] = useState(false);
  const rotateDeg = useAnimatedStyle(() => ({
    transform: [{ rotate: `${interpolate(revealed ? 1 : 0, [0, 1], [0, 180])}deg` }],
  }));
  const flipFront = useAnimatedStyle(() => ({
    opacity: revealed ? 0 : 1,
    transform: [{ rotateY: `${interpolate(revealed ? 1 : 0, [0, 1], [0, 90])}deg` }],
  }));
  const flipBack = useAnimatedStyle(() => ({
    opacity: revealed ? 1 : 0,
    transform: [{ rotateY: `${interpolate(revealed ? 1 : 0, [0, 1], [-90, 0])}deg` }],
  }));
  return (
    <Pressable onPress={() => setRevealed((r) => !r)} style={{ width: 140, marginRight: 14 }} accessibilityLabel={`Fiche animal : ${animal.name}`}>
      <View style={[styles.flipCard, { backgroundColor: animal.color }]}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.flipFace, styles.flipFront, flipFront]}>
          <Ionicons name="paw" size={40} color="#FFFFFF" />
          <Text className="text-white font-sans-bold text-sm mt-2 text-center">{animal.name}</Text>
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, styles.flipFace, styles.flipBack, flipBack]}>
          <Text className="text-white font-sans-black text-3xl">{animal.name.charAt(0)}</Text>
          <Text className="text-white font-sans-semibold text-xs mt-2 text-center">Habitat{'\n'}{animal.habitat}</Text>
        </Animated.View>
      </View>
    </Pressable>
  );
};

const ANIMALS = [
  { name: 'Lion', habitat: 'Brousse', color: '#E65100' },
  { name: 'Éléphant', habitat: 'Savane', color: '#8D6E63' },
  { name: 'Girafe', habitat: 'Horizon', color: '#D4A04C' },
  { name: 'Zèbre', habitat: 'Plaines', color: '#5D4037' },
  { name: 'Hyène', habitat: 'Terrier', color: '#6B3410' },
];

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);

const SavaneScene = () => {
  const sunPulse = useSharedValue(1);
  sunPulse.value = withRepeat(withTiming(1.06, { duration: 2800 }), -1, true);
  const sunStyle = useAnimatedProps(() => ({ r: 34 * sunPulse.value }));
  const dash = useSharedValue(0);
  dash.value = withRepeat(withTiming(1, { duration: 3500 }), -1, false);
  const vultureStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: Math.sin(Date.now() / 1200) * 3 }, { translateX: Math.sin(Date.now() / 1800) * 4 }],
  }));

  return (
    <Svg viewBox="0 0 360 250" style={{ width: '100%', height: 250 }}>
      <Defs>
        <SvgRadialGradient id="skyGlow" cx="70%" cy="20%" r="85%">
          <Stop offset="0%" stopColor="#FFE082" />
          <Stop offset="50%" stopColor="#FFCC80" />
          <Stop offset="100%" stopColor="#FF8F00" />
        </SvgRadialGradient>
        <ClipPath id="sunClip">
          <AnimatedCircle cx="250" cy="60" r="34" animatedProps={sunStyle} />
        </ClipPath>
      </Defs>
      <Rect x="0" y="0" width="360" height="250" fill="url(#skyGlow)" />
      <AnimatedCircle cx="250" cy="60" r="34" animatedProps={sunStyle} fill="#FFF3C4" />
      <AnimatedCircle cx="250" cy="60" r="34" animatedProps={sunStyle} fill="#FFB300" clipPath="url(#sunClip)" opacity={0.35} />
      <Path d="M0 145 Q90 105 180 130 Q270 155 360 120 L360 250 L0 250 Z" fill="#C68642" opacity={0.75} />
      <Path d="M0 175 Q80 140 180 165 Q280 190 360 160 L360 250 L0 250 Z" fill="#B17638" opacity={0.85} />
      <Path d="M0 200 Q60 185 130 200 Q210 215 280 195 Q325 185 360 200 L360 250 L0 250 Z" fill="#8D6E63" />
      <Path d="M70 145 Q73 125 75 115 L78 125 Q80 115 83 115 L86 125 Q88 125 90 145 Z" fill="#6B3410" />
      <Circle cx="80" cy="110" r="22" fill="#3E2723" opacity={0.55} />
      <G transform="translate(280, 160)">
        <Path d="M0 0 L4 -35 L7 -8 L12 -30 L15 -5 L20 -28 L22 -3 L26 -25 L28 0 Z" fill="#3E2723" opacity={0.7} />
        <Ellipse cx="14" cy="3" rx="16" ry="5" fill="#3E2723" opacity={0.5} />
      </G>
      <AnimatedPath
        d="M30 190 Q60 175 90 188 Q120 200 150 185 Q180 170 210 188 Q240 205 270 185"
        stroke="#FFF3C4"
        strokeWidth={2}
        strokeDasharray="6 6"
        strokeDashoffset={dash.value * -24}
        fill="none"
        opacity={0.6}
      />
      <Animated.View style={[{ position: 'absolute', top: 55, left: 50 }, vultureStyle]}>
        <Ionicons name="egg-outline" size={8} color="#3E2723" />
      </Animated.View>
    </Svg>
  );
};

const ProgressRing = ({ size, progress, color }: { size: number; progress: number; color: string }) => {
  const r = (size - 8) / 2;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx={size / 2} cy={size / 2} r={r} stroke={Colors.light.border} strokeWidth={4} fill="none" />
      <AnimatedPath
        d={`M ${size / 2} ${(size - 2 * r) / 2} A ${r} ${r} 0 ${progress > 0.5 ? 1 : 0} 1 ${size / 2 + r * Math.sin(progress * 2 * Math.PI)} ${size / 2 - r * Math.cos(progress * 2 * Math.PI)}`}
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
};

const Home = () => {
  const [favIdx, setFavIdx] = useState<number | null>(0);
  const [ageGate, setAgeGate] = useState<'3-6' | '7-10' | null>(null);
  const [mode, setMode] = useState<'découvrir' | 'apprendre'>('découvrir');
  const modeScale = useSharedValue(1);
  modeScale.value = withTiming(mode === 'découvrir' ? 1 : 1.05, { duration: 300 });

  return (
    <ExpressScreen contentContainerStyle={{ paddingHorizontal: 0 }}>
      <View>
        {/* HERO */}
        <LinearGradient colors={['#FFE082', '#FFCC80', '#FFF6E5']} style={styles.hero}>
          <View style={styles.heroTopPad}>
            <View style={styles.eyebrowWrap}>
              <LinearGradient colors={['#5D4037', '#3E2723']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.eyebrow}>
                <Ionicons name="sparkles" size={12} color="#FFD54F" />
                <Text className="text-white font-sans-bold text-xs tracking-wider uppercase">Histoires • Animaux • Savane</Text>
              </LinearGradient>
            </View>
            <Text className="text-[#3E2723] font-sans-black text-5xl leading-none mt-3">Kirikou</Text>
            <Text className="text-[#5D4037] font-sans-semibold text-lg mt-1 italic">et la savane qui chante</Text>
            <Text className="text-[#5D4037] font-sans-medium text-sm mt-4 leading-snug" style={{ maxWidth: 280 }}>
              Des histoires interactives et des activités ludiques pour découvrir la faune, la flore et la culture de la grande savane.
            </Text>
            <View style={styles.modeToggleWrap}>
              <View style={styles.modeToggleBg}>
                <View style={[styles.modePill, mode === 'découvrir' && { left: 4 }]} />
                <Pressable
                  style={styles.modeBtn}
                  onPress={() => setMode('découvrir')}
                  accessibilityLabel="Mode découvrir">
                  <Text className={`font-sans-bold text-xs ${mode === 'découvrir' ? 'text-white' : 'text-[#7C5A3A]'}`}>Découvrir</Text>
                </Pressable>
                <Pressable
                  style={styles.modeBtn}
                  onPress={() => setMode('apprendre')}
                  accessibilityLabel="Mode apprendre">
                  <Text className={`font-sans-bold text-xs ${mode === 'apprendre' ? 'text-white' : 'text-[#7C5A3A]'}`}>Apprendre</Text>
                </Pressable>
              </View>
            </View>
          </View>
          <View style={styles.heroSceneWrap}>
            <SavaneScene />
          </View>
        </LinearGradient>

        {/* AGE GATE */}
        <View style={styles.ageGateWrap}>
          <View style={styles.ageGateInner}>
            <Text className="text-[#7C5A3A] font-sans-bold text-xs uppercase tracking-wider">Âge</Text>
            <View style={styles.ageBtnRow}>
              <Pressable
                style={[styles.ageBtn, ageGate === '3-6' && styles.ageBtnActive]}
                onPress={() => setAgeGate('3-6')}
                accessibilityLabel="Tranche 3 à 6 ans">
                <Text className={`font-sans-bold text-sm ${ageGate === '3-6' ? 'text-white' : 'text-[#5D4037]'}`}>3-6</Text>
              </Pressable>
              <Pressable
                style={[styles.ageBtn, ageGate === '7-10' && styles.ageBtnActive]}
                onPress={() => setAgeGate('7-10')}
                accessibilityLabel="Tranche 7 à 10 ans">
                <Text className={`font-sans-bold text-sm ${ageGate === '7-10' ? 'text-white' : 'text-[#5D4037]'}`}>7-10</Text>
              </Pressable>
              <Pressable
                style={[styles.ageBtn, ageGate === null && styles.ageBtnActive]}
                onPress={() => setAgeGate(null)}
                accessibilityLabel="Tous âges">
                <Text className={`font-sans-bold text-sm ${ageGate === null ? 'text-white' : 'text-[#5D4037]'}`}>Tous</Text>
              </Pressable>
            </View>
            {ageGate && <Text className="text-[#7C5A3A] font-sans-medium text-xs mt-2">Contenu adapté : {ageGate} ans</Text>}
          </View>
        </View>

        {/* STORIES CAROUSEL */}
        <View style={styles.sectionPad}>
          <View style={styles.sectionHead}>
            <View>
              <Text className="text-[#7C5A3A] font-sans-bold text-xs uppercase tracking-wider">À écouter ce soir</Text>
              <Text className="text-[#2A1810] font-sans-black text-2xl mt-1">Histoires interactives</Text>
            </View>
            <Pressable
              style={styles.seeAll}
              onPress={() => setFavIdx((p) => (p === null ? 0 : null))}
              accessibilityLabel="Voir toutes les histoires">
              <Ionicons name="arrow-forward-circle" size={22} color={Colors.light.tint} />
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel} contentContainerStyle={{ paddingHorizontal: 20 }}>
            {STORIES.map((s, i) => (
              <Pressable
                key={i}
                style={[styles.storyCard, { borderColor: Colors.light.border }]}
                onPress={() => setFavIdx((p) => (p === i ? null : i))}
                accessibilityLabel={`Histoire : ${s.title}, durée ${s.duration}, ${s.age}`}>
                <LinearGradient
                  colors={[s.accent, '#3E2723']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.storyThumb}>
                  <Ionicons name={s.glyph as IconName} size={32} color="#FFF3C4" />
                  <View style={styles.storyBadge}>
                    <Text className="text-white font-sans-bold text-xs">{s.age}</Text>
                  </View>
                  <Pressable
                    style={styles.heartBtn}
                    onPress={() => setFavIdx((p) => (p === i ? null : i))}
                    accessibilityLabel={favIdx === i ? 'Retirer des favoris' : 'Ajouter aux favoris'}>
                    <Ionicons name={favIdx === i ? 'heart' : 'heart-outline'} size={18} color={favIdx === i ? '#FF5252' : '#FFFFFF'} />
                  </Pressable>
                </LinearGradient>
                <Text className="text-[#2A1810] font-sans-bold text-base mt-3" numberOfLines={2}>{s.title}</Text>
                <View style={styles.storyMeta}>
                  <Ionicons name="time-outline" size={13} color={Colors.light.muted} />
                  <Text className="text-[#7C5A3A] font-sans-medium text-xs">{s.duration}</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* ACTIVITIES GRID */}
        <View style={[styles.sectionPad, { paddingTop: 8 }]}>
          <Text className="text-[#7C5A3A] font-sans-bold text-xs uppercase tracking-wider">Petits jeux</Text>
          <Text className="text-[#2A1810] font-sans-black text-2xl mt-1 mb-4">Activités de la savane</Text>
          <View style={styles.actGrid}>
            {ACTIVITIES.map((a, i) => (
              <Pressable
                key={i}
                style={[styles.actCard, { backgroundColor: Colors.light.surface, borderColor: Colors.light.border }]}
                onPress={() => setMode((m) => m)}
                accessibilityLabel={a.label}>
                <View style={[styles.actIcon, { backgroundColor: a.color }]}>
                  <Ionicons name={a.icon} size={22} color="#FFFFFF" />
                </View>
                <Text className="text-[#2A1810] font-sans-bold text-sm mt-2">{a.label}</Text>
                <Text className="text-[#7C5A3A] font-sans-medium text-xs mt-0.5" numberOfLines={1}>{a.subtitle}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* FEATURED ANIMAL REVEAL */}
        <View style={styles.featuredWrap}>
          <LinearGradient colors={['#E65100', '#BF360C', '#3E2723']} style={styles.featured}>
            <View style={styles.featuredHeader}>
              <View>
                <Text className="text-[#FFE082] font-sans-bold text-xs uppercase tracking-wider">Le savais-tu ?</Text>
                <Text className="text-white font-sans-black text-2xl mt-1">Animal mystère</Text>
              </View>
              <ProgressRing size={56} progress={0.7} color="#FFD54F" />
            </View>
            <View style={styles.revealRow}>
              {ANIMALS.slice(0, 3).map((a, i) => (
                <AnimalCard key={i} idx={i} animal={a} />
              ))}
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 14 }}>
              {ANIMALS.map((a, i) => (
                <AnimalCard key={i} idx={i} animal={a} />
              ))}
            </ScrollView>
            <Text className="text-white font-sans-medium text-xs mt-3" style={{ paddingHorizontal: 20 }}>
              Touche une carte pour révéler l’habitat de l’animal.
            </Text>
          </LinearGradient>
        </View>

        {/* DAILY RITUAL BANNER */}
        <View style={styles.sectionPad}>
          <LinearGradient colors={['#D4A04C', '#B17638']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.ritual}>
            <View style={styles.ritualIconWrap}>
              <Ionicons name="sunny" size={28} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text className="text-white font-sans-black text-lg">Le rituel du soir</Text>
              <Text className="text-white font-sans-medium text-xs mt-1" style={{ opacity: 0.9 }}>
                Une histoire, une question, un sommeil paisible sous les étoiles de la savane.
              </Text>
            </View>
            <Pressable
              style={styles.ritualBtn}
              onPress={() => setMode((m) => (m === 'découvrir' ? 'apprendre' : 'découvrir'))}
              accessibilityLabel="Commencer le rituel du soir">
              <Ionicons name="play" size={18} color={Colors.light.tint} />
            </Pressable>
          </LinearGradient>
        </View>

        <View style={{ height: 32 }} />
      </View>
    </ExpressScreen>
  );
};

const styles = StyleSheet.create({
  hero: { paddingBottom: 24 },
  heroTopPad: { paddingHorizontal: 20, paddingTop: 28 },
  eyebrowWrap: { flexDirection: 'row' },
  eyebrow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, gap: 6 },
  modeToggleWrap: { flexDirection: 'row', marginTop: 20 },
  modeToggleBg: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 999, padding: 4, position: 'relative' },
  modePill: { position: 'absolute', top: 4, left: 4, width: (width - 48) / 2, height: 34, backgroundColor: '#C2410C', borderRadius: 999 },
  modeBtn: { width: (width - 48) / 2, height: 34, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  heroSceneWrap: { marginTop: 8, paddingHorizontal: 0 },
  ageGateWrap: { backgroundColor: '#FFF6E5', borderTopWidth: 1, borderTopColor: '#E8D5BC', paddingVertical: 16 },
  ageGateInner: { paddingHorizontal: 20, gap: 10 },
  ageBtnRow: { flexDirection: 'row', gap: 10 },
  ageBtn: { flex: 1, paddingVertical: 12, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8D5BC', alignItems: 'center' },
  ageBtnActive: { backgroundColor: '#5D4037', borderColor: '#3E2723' },
  sectionPad: { paddingHorizontal: 20, paddingTop: 28 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  seeAll: { padding: 4 },
  carousel: { marginHorizontal: -20 },
  storyCard: { width: 200, marginRight: 14, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 12, borderWidth: 1 },
  storyThumb: { width: '100%', height: 130, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  storyBadge: { position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(62,39,35,0.7)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  heartBtn: { position: 'absolute', top: 8, right: 8, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  storyMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  actGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actCard: { width: (width - 52) / 2, borderRadius: 18, padding: 16, borderWidth: 1, alignItems: 'flex-start' },
  actIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  featuredWrap: { paddingHorizontal: 0, marginTop: 28 },
  featured: { paddingBottom: 24, paddingTop: 24 },
  featuredHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20 },
  revealRow: { display: 'none' },
  ritual: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, borderRadius: 22 },
  ritualIconWrap: { width: 48, height: 48, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  ritualBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  flipCard: { width: 140, height: 170, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backfaceVisibility: 'hidden' },
  flipFace: { backfaceVisibility: 'hidden', alignItems: 'center', justifyContent: 'center', padding: 12 },
  flipFront: { transform: [{ rotateY: '0deg' }] },
  flipBack: { transform: [{ rotateY: '180deg' }] },
});

export default Home;
