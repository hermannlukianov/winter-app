import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const CHAPTER_GOAL = 2;

export default function TodayScreen() {
	const [chaptersToday, setChaptersToday] = useState(0);

	const isGoalDone = chaptersToday >= CHAPTER_GOAL;

	return (
		<View style={styles.screen}>
			<Text style={styles.title}>Сегодня</Text>

			<View style={styles.card}>
				<Text style={styles.cardTitle}>Война и мир</Text>

				<Text style={styles.text}>
					Главы сегодня: {chaptersToday} из {CHAPTER_GOAL}
				</Text>

				<View style={styles.goalRow}>
					<SymbolView
						name={isGoalDone ? "checkmark.circle.fill" : "circle"}
						tintColor="#34C759"
						size={20}
					/>
					<Text>Цель на сегодня</Text>
				</View>

				<Pressable
					style={styles.button}
					onPress={() => setChaptersToday(chaptersToday + 1)}
				>
					<Text style={styles.buttonText}>+1 глава</Text>
				</Pressable>
			</View>

			<View style={styles.card}>
				<Text style={styles.cardTitle}>Улица</Text>
				<Text style={styles.text}>Сегодня ещё не выходил</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	goalRow: { flexDirection: "row", alignItems: "center", gap: 6 },
	screen: { flex: 1, padding: 24, gap: 12, backgroundColor: "#F5F5F0" },
	title: { fontSize: 32, fontWeight: "700", marginBottom: 4 },
	card: { backgroundColor: "white", borderRadius: 16, padding: 16 },
	cardTitle: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
	text: { fontSize: 16 },
	button: {
		marginTop: 12,
		backgroundColor: "#2F2F2F",
		borderRadius: 12,
		paddingVertical: 10,
		alignItems: "center",
	},
	buttonText: { color: "white", fontSize: 16, fontWeight: "600" },
});
