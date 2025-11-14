import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet } from "react-native";



export default function PokemonDetails() {
  const params = useLocalSearchParams();
  console.log(params.name);

  useEffect(() => { }, []);

  async function fetchPokemonByName(name: string) {
    try {

    } catch (e) {
      console.log(e)
    }
  }

  return (
    <>
      <Stack.Screen options={{ title: params.name as string || "Pokemon Details"}} />
      <ScrollView
        contentContainerStyle={{
          gap: 16,
          padding: 16,
        }}
      >
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  type: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'grey',
    textAlign: 'center',
  }
})
