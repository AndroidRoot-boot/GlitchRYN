import React, { useMemo, useState } from "react";
import {
  SafeAreaView, ScrollView, View, Text, Pressable, TextInput,
  StyleSheet, StatusBar
} from "react-native";

const RED = "#FF303B";
const targets = ["TestPlayer_01", "RedDummy", "ArenaBot", "GlitchTarget"];

function ActionButton({ title, onPress, danger = false, wide = false }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [
      styles.action, danger && styles.actionDanger, wide && styles.wide,
      pressed && { opacity: 0.72, transform: [{ scale: 0.98 }] }
    ]}>
      <Text style={styles.actionText}>{title}</Text>
    </Pressable>
  );
}

export default function App() {
  const [tab, setTab] = useState("CONTROL");
  const [profile, setProfile] = useState("GLITCHRYN");
  const [target, setTarget] = useState(targets[0]);
  const [status, setStatus] = useState("SYSTEM READY");
  const [coords, setCoords] = useState("0, 100, 0");
  const [aura, setAura] = useState(false);
  const [glitch, setGlitch] = useState(false);
  const [flying, setFlying] = useState(false);
  const [banned, setBanned] = useState(false);

  const coordinateLabel = useMemo(() => coords.trim() || "0, 100, 0", [coords]);

  const simulate = (message) => setStatus(message);
  const reflect = () => {
    setStatus("FLING DETECTED  •  SHIELD ACTIVE");
    setTimeout(() => setStatus("FLING REFLECTED  •  TEST ATTACKER RESET TO SPAWN"), 1100);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#09090D" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>GLITCH<Text style={{ color: RED }}>RYN</Text></Text>
            <Text style={styles.version}>PRIVATE SANDBOX  •  v1.0</Text>
          </View>
          <View style={styles.live}><View style={styles.dot} /><Text style={styles.liveText}>LOCAL DEMO</Text></View>
        </View>

        <View style={styles.profilePanel}>
          <Text style={styles.profileHeading}>INTERFACE PROFILE</Text>
          <View style={styles.profileSwitch}>
            {["GLITCHRYN", "DELTA"].map((name) => (
              <Pressable key={name} onPress={() => { setProfile(name); simulate(name + " VISUAL PROFILE SELECTED"); }}
                style={[styles.profileButton, profile === name && styles.profileButtonActive]}>
                <Text style={[styles.profileButtonText, profile === name && styles.profileButtonTextActive]}>{name}</Text>
              </Pressable>
            ))}
          </View>
          <View style={[styles.profilePreview, profile === "GLITCHRYN" ? styles.glitchPreview : styles.deltaPreview]}>
            <Text style={styles.profileName}>{profile}</Text>
            <Text style={styles.profileDescription}>
              {profile === "GLITCHRYN" ? "EXPANDED LAYOUT • LARGE CONTROL PANEL" : "COMPACT VISUAL PRESET • DEMO ONLY"}
            </Text>
            <Text style={styles.profileFootnote}>Visual profile only — does not launch or connect to an executor.</Text>
          </View>
        </View>

        <View style={styles.avatarCard}>
          <View style={styles.avatar}>
            <View style={styles.avatarHead}><View style={styles.eyes}><View /><View /></View></View>
            <View style={styles.avatarBody} />
            <View style={styles.avatarLegs}><View /><View /></View>
          </View>
          <View style={styles.avatarInfo}>
            <Text style={styles.muted}>ACTIVE AVATAR</Text>
            <Text style={styles.avatarName}>GlitchRyn</Text>
            <Text style={styles.redText}>RED GLITCH SKIN</Text>
            <Text style={styles.mutedSmall}>Mock character preview</Text>
          </View>
          <View style={styles.avatarBadge}><Text style={styles.avatarBadgeText}>GR</Text></View>
        </View>

        {banned && (
          <View style={styles.banned}>
            <Text style={styles.bannedTitle}>BANNED</Text>
            <Text style={styles.bannedSub}>SIMULATED NOTICE • THIS APP ONLY</Text>
          </View>
        )}

        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>SYSTEM STATUS</Text>
          <Text style={styles.statusValue}>{status}</Text>
        </View>

        <View style={styles.tabs}>
          {["CONTROL", "TARGETS", "VISUALS"].map((item) => (
            <Pressable key={item} onPress={() => setTab(item)} style={[styles.tab, tab === item && styles.tabActive]}>
              <Text style={[styles.tabText, tab === item && styles.tabTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        {tab === "CONTROL" && <>
          <Text style={styles.section}>MOVEMENT SIMULATOR</Text>
          <View style={styles.grid}>
            <ActionButton title={flying ? "STOP FLY" : "FLY"} onPress={() => { setFlying(!flying); simulate(flying ? "FLIGHT DISABLED" : "FLIGHT ENABLED • MOCK MAP"); }} />
            <ActionButton title="TELEPORT" onPress={() => simulate("TELEPORTED TO SELECTED MOCK TARGET")} />
            <ActionButton title="RETURN TO SPAWN" onPress={() => { setCoords("0, 100, 0"); simulate("RETURNED TO MOCK SPAWN"); }} />
            <ActionButton title="SPIN KICK" onPress={() => simulate("SPIN KICK ANIMATION PLAYED")} />
          </View>
          <Text style={styles.section}>COORDINATES</Text>
          <TextInput value={coords} onChangeText={setCoords} style={styles.input} placeholder="X, Y, Z" placeholderTextColor="#777" />
          <Text style={styles.coordText}>CURRENT MOCK POSITION: {coordinateLabel}</Text>
          <ActionButton title="APPLY MOCK COORDINATES" wide onPress={() => simulate("MOCK POSITION SET TO " + coordinateLabel)} />
          <Text style={styles.section}>ANTI-FLING / REFLECT</Text>
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>DEFENSE SIMULATION</Text>
            <Text style={styles.mutedSmall}>Runs a local demo sequence; it cannot detect or affect live Roblox players.</Text>
          </View>
          <ActionButton title="TEST FLING REFLECT" danger wide onPress={reflect} />
        </>}

        {tab === "TARGETS" && <>
          <Text style={styles.section}>SELECT MOCK TARGET</Text>
          {targets.map((name) => (
            <Pressable key={name} onPress={() => { setTarget(name); simulate("SELECTED TARGET: " + name); }} style={[styles.target, target === name && styles.targetSelected]}>
              <View style={styles.targetIcon}><Text style={styles.targetIconText}>{name.slice(0, 1)}</Text></View>
              <View style={{ flex: 1 }}><Text style={styles.targetName}>{name}</Text><Text style={styles.mutedSmall}>Private test dummy</Text></View>
              <Text style={target === name ? styles.redText : styles.mutedSmall}>{target === name ? "SELECTED" : "SELECT"}</Text>
            </Pressable>
          ))}
          <Text style={styles.coordText}>Selected: {target}</Text>
          <ActionButton title="SIMULATE TELEPORT TO TARGET" wide onPress={() => simulate("TELEPORT DEMO → " + target)} />
          <ActionButton title={banned ? "HIDE BANNED NOTICE" : "SHOW BANNED NOTICE"} danger wide onPress={() => { setBanned(!banned); simulate(banned ? "NOTICE HIDDEN" : "BANNED NOTICE SHOWN IN THIS APP"); }} />
        </>}

        {tab === "VISUALS" && <>
          <Text style={styles.section}>VISUAL EFFECTS</Text>
          <View style={styles.effectRow}>
            <View style={{ flex: 1 }}><Text style={styles.targetName}>RED AURA</Text><Text style={styles.mutedSmall}>Avatar glow simulation</Text></View>
            <ActionButton title={aura ? "ON" : "OFF"} danger={aura} onPress={() => { setAura(!aura); simulate(aura ? "RED AURA DISABLED" : "RED AURA ENABLED"); }} />
          </View>
          <View style={styles.effectRow}>
            <View style={{ flex: 1 }}><Text style={styles.targetName}>GLITCH EFFECT</Text><Text style={styles.mutedSmall}>Screen distortion simulation</Text></View>
            <ActionButton title={glitch ? "ON" : "OFF"} danger={glitch} onPress={() => { setGlitch(!glitch); simulate(glitch ? "GLITCH EFFECT DISABLED" : "GLITCH EFFECT ENABLED"); }} />
          </View>
          <ActionButton title="PLAY SPIN KICK ANIMATION" wide onPress={() => simulate("SPIN KICK ANIMATION PLAYED")} />
          <ActionButton title="SHOW BANNED NOTICE" danger wide onPress={() => { setBanned(true); simulate("SIMULATED BANNED NOTICE ACTIVE"); }} />
        </>}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>GLITCHRYN(1)</Text>
          <Text style={styles.footerText}>Standalone visual sandbox • Not affiliated with Roblox</Text>
          <Text style={styles.footerText}>All controls are demo-only and affect this app only.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#09090D" },
  container: { padding: 18, paddingBottom: 36 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 18 },
  brand: { color: "#F5F5F7", fontSize: 28, fontWeight: "900", letterSpacing: 1.5 },
  version: { color: "#85858F", fontSize: 10, letterSpacing: 1.5, marginTop: 3 },
  live: { flexDirection: "row", alignItems: "center", backgroundColor: "#19191F", paddingHorizontal: 10, paddingVertical: 8, borderRadius: 20 },
  dot: { width: 7, height: 7, borderRadius: 5, backgroundColor: "#54E38E", marginRight: 7 },
  liveText: { color: "#D8D8DE", fontSize: 9, fontWeight: "800" },
  profilePanel: { backgroundColor: "#15151C", borderColor: "#393943", borderWidth: 1, borderRadius: 16, padding: 14, marginBottom: 14 },
  profileHeading: { color: "#FF6971", fontSize: 10, fontWeight: "900", letterSpacing: 1.5, marginBottom: 10 },
  profileSwitch: { flexDirection: "row", backgroundColor: "#09090D", borderRadius: 10, padding: 4, marginBottom: 10 },
  profileButton: { flex: 1, alignItems: "center", paddingVertical: 11, borderRadius: 8 },
  profileButtonActive: { backgroundColor: "#49131A", borderWidth: 1, borderColor: "#A72B35" },
  profileButtonText: { color: "#85858F", fontSize: 11, fontWeight: "900" },
  profileButtonTextActive: { color: "#FF6971" },
  profilePreview: { backgroundColor: "#211116", borderRadius: 11, padding: 14, justifyContent: "center", borderWidth: 1, borderColor: "#70202A" },
  glitchPreview: { minHeight: 174 },
  deltaPreview: { minHeight: 112, backgroundColor: "#17171E", borderColor: "#393943" },
  profileName: { color: "#FFFFFF", fontSize: 20, fontWeight: "900", letterSpacing: 1 },
  profileDescription: { color: "#FF6971", fontSize: 10, fontWeight: "900", marginTop: 8 },
  profileFootnote: { color: "#92929D", fontSize: 9, marginTop: 9 },
  avatarCard: { backgroundColor: "#15151C", borderColor: "#292932", borderWidth: 1, borderRadius: 18, padding: 16, flexDirection: "row", alignItems: "center", marginBottom: 14 },
  avatar: { width: 78, height: 100, alignItems: "center", justifyContent: "center", marginRight: 16 },
  avatarHead: { width: 37, height: 37, backgroundColor: "#B51D29", borderRadius: 9, borderWidth: 2, borderColor: "#FF4652", justifyContent: "center", alignItems: "center" },
  eyes: { flexDirection: "row", gap: 8 },
  eyes: { flexDirection: "row", gap: 8 },
  avatarBody: { width: 53, height: 34, backgroundColor: "#8E101A", borderRadius: 7, marginTop: 3, borderWidth: 1, borderColor: "#FF303B" },
  avatarLegs: { flexDirection: "row", gap: 5 },
  avatarBadge: { marginLeft: "auto", borderWidth: 1, borderColor: "#8D2028", backgroundColor: "#280E12", padding: 10, borderRadius: 12 },
  avatarBadgeText: { color: "#FF5660", fontWeight: "900" },
  avatarInfo: { flex: 1 },
  avatarName: { color: "white", fontSize: 21, fontWeight: "900", marginVertical: 3 },
  redText: { color: "#FF5962", fontSize: 11, fontWeight: "900" },
  muted: { color: "#92929D", fontSize: 10, letterSpacing: 1 },
  mutedSmall: { color: "#85858F", fontSize: 10, marginTop: 4, lineHeight: 15 },
  banned: { backgroundColor: "#390D12", borderWidth: 1, borderColor: RED, borderRadius: 14, padding: 14, alignItems: "center", marginBottom: 14 },
  bannedTitle: { color: "#FF303B", fontSize: 29, fontWeight: "900", letterSpacing: 4 },
  bannedSub: { color: "#FF9AA0", fontSize: 9, marginTop: 3, letterSpacing: 1 },
  statusBox: { backgroundColor: "#15151C", borderRadius: 12, padding: 13, borderLeftWidth: 3, borderLeftColor: RED, marginBottom: 15 },
  statusLabel: { color: "#777783", fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  statusValue: { color: "#F5F5F7", fontSize: 12, fontWeight: "800", marginTop: 5 },
  tabs: { flexDirection: "row", backgroundColor: "#15151C", borderRadius: 12, padding: 4, marginBottom: 18 },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center", borderRadius: 9 },
  tabActive: { backgroundColor: "#49131A" },
  tabText: { color: "#85858F", fontSize: 10, fontWeight: "900" },
  tabTextActive: { color: "#FF6971" },
  section: { color: "#FF6971", fontSize: 11, fontWeight: "900", letterSpacing: 1.5, marginTop: 9, marginBottom: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  action: { backgroundColor: "#24242D", borderWidth: 1, borderColor: "#393943", borderRadius: 11, paddingVertical: 14, paddingHorizontal: 12, minHeight: 48, width: "48%", alignItems: "center", justifyContent: "center", marginBottom: 9 },
  actionDanger: { backgroundColor: "#50131A", borderColor: "#A72B35" },
  wide: { width: "100%" },
  actionText: { color: "#F4F4F6", fontSize: 10, fontWeight: "900", letterSpacing: 0.5, textAlign: "center" },
  input: { backgroundColor: "#15151C", borderWidth: 1, borderColor: "#393943", color: "white", borderRadius: 10, padding: 13, fontSize: 14, marginBottom: 7 },
  coordText: { color: "#A5A5AF", fontSize: 10, marginVertical: 8, lineHeight: 16 },
  infoBox: { backgroundColor: "#17171E", padding: 13, borderRadius: 11, marginBottom: 10, borderWidth: 1, borderColor: "#30303A" },
  infoTitle: { color: "#FF6971", fontWeight: "900", fontSize: 11, marginBottom: 4 },
  target: { flexDirection: "row", alignItems: "center", backgroundColor: "#15151C", borderWidth: 1, borderColor: "#292932", borderRadius: 12, padding: 12, marginBottom: 9 },
  targetSelected: { borderColor: RED, backgroundColor: "#241217" },
  targetIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: "#3A1117", alignItems: "center", justifyContent: "center", marginRight: 11 },
  targetIconText: { color: "#FF6971", fontWeight: "900", fontSize: 16 },
  targetName: { color: "#F3F3F5", fontSize: 12, fontWeight: "800" },
  effectRow: { flexDirection: "row", alignItems: "center", backgroundColor: "#15151C", borderRadius: 12, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: "#292932" },
  footer: { borderTopWidth: 1, borderTopColor: "#292932", marginTop: 22, paddingTop: 16, alignItems: "center" },
  footerTitle: { color: "#FF5962", fontSize: 12, fontWeight: "900", letterSpacing: 2 },
  footerText: { color: "#777783", fontSize: 9, marginTop: 5, textAlign: "center" }
});
