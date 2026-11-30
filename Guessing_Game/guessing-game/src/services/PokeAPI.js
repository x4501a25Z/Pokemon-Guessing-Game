import axios from 'axios';

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';

export const normalizePokemonName = (name) =>
    name.toLowerCase().replace(/[\s'-]/g, '');

export const formatPokemonName = (name) =>
    name.replace(/[-']/g, ' ');

export const fetchPokemonNames = async () => {
    const response = await axios.get(`${BASE_URL}?limit=2000`);
    return response.data.results.map((pokemon) => pokemon.name);
};

export const fetchRandomPokemon = async () => {
    try {
        const randomId = Math.floor(Math.random() * 1010) + 1;
        const response = await axios.get(`${BASE_URL}/${randomId}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching Pokémon:", error);
        throw error; 
    }
};