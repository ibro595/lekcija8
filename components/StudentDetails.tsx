import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';

type Props = {
  name: string;
  description: string;
  image: ImageSourcePropType;
};

export default function StudentDetails({ name, description, image }: Props) {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.img} />

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    margin: 10,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  img: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  info: {
    marginLeft: 10,
  },
  name: {
    fontWeight: 'bold',
  },
});