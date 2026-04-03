import { StyleSheet, Text, View } from 'react-native';
import StudentDetails from '../../components/StudentDetails';
export default function StudentsScreen() {
  return (
    <View>
      <Text style={styles.text}>Students Screen</Text>

      <StudentDetails
        name="Ellie"
        image={require('../../assets/images/student.png')}
        description="Lorem ipsum"
      />

      <StudentDetails
        name="John"
        image={require('../../assets/images/student.png')}
        description="Student 2"
      />

      <StudentDetails
        name="Sarah"
        image={require('../../assets/images/student.png')}
        description="Student 3"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    fontSize: 20,
    marginVertical: 20,
  },
});