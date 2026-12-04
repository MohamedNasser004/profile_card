import { Text, View, StyleSheet } from "react-native";

interface ProfileCardProps {
  name: string;
  role: string;
}

const ProfileCard = ({
  name = "mohame",
  role = "Software Engineer",
}: ProfileCardProps) => {
  return (
    <View style={styles.card     }>
      <Text style={styles.title}>
        Name is
        <Text style={styles.name}> {name}</Text>
      </Text>
      <Text style={styles.title}>
        Role is
        <Text style={styles.role}> {role}</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
      card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#291987',
  },
  role: {
    fontSize: 16,
    color: '#555555',
    marginTop: 8,
  },
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
    width: 300,
    height: 300,
    borderRadius: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333333",
  },
});

export default ProfileCard;
