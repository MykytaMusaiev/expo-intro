import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

interface Pokemon {
  name: string;
  url: string;
  image?: string;
  imageBack?: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  }
}

const colorsByType = {
  "normal": "#A8A77A",
  "fire": "#EE8130",
  "water": "#6390F0",
  "grass": "#7AC74C",
  "electric": "#F7D02C",
  "ice": "#96D9D6",
  "fighting": "#C22E28",
  "poison": "#A33EA1",
  "ground": "#E2BF65",
  "flying": "#A98FF3",
  "psychic": "#F95587",
  "bug": "#A6B91A",
  "rock": "#B6A136",
  "ghost": "#735797",
  "dragon": "#6F35FC",
  "dark": "#705746",
  "steel": "#B7B7CE",
  "fairy": "#D685AD"
}

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  console.log(JSON.stringify(pokemons[0], null, 2));

  useEffect(() => {
    fetchpokemons();
  }, []);

  async function fetchpokemons() {
    try {
      const data = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10").then(res => res.json());

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: Pokemon) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            types: details.types,
          }
        }));

      setPokemons(detailedPokemons);
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <ScrollView
      contentContainerStyle={{
        gap: 16,
        padding: 16,
      }}
    >
      {pokemons.map(pokemon => (
        <Link key={pokemon.name}
          href={{pathname: "/PokemonDetails", params: {name: pokemon.name}}}
          asChild
           style={{
            // @ts-ignore
            backgroundColor: colorsByType[pokemon.types[0].type.name] + 70,
            padding: 20,
            borderRadius: 20,
          }}
        >
          <Pressable>
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.type}>{pokemon.types[0].type.name}</Text>
            <View style={{
              flexDirection: 'row',
            }}>
              <Image
                source={{ uri: pokemon.image }}
                style={{ width: 150, height: 150 }}
                alt="poke img"
              />
              <Image
                source={{ uri: pokemon.imageBack }}
                style={{ width: 150, height: 150 }}
                alt="poke img"
              />
            </View>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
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
