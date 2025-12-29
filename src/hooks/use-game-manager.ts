import { useCallback, useEffect, useState } from "react"
import {pokemonService } from '../service/pokemon.service';
import type { Pokemon } from '../types/pokemon.interface';

export const GameStatus = {
    Playing : 'playing',
    Correct : 'correct',
    Wrong : 'wrong',
} as const;

export type GameStatus = (typeof GameStatus)[keyof typeof GameStatus];

export const useGameManager = () => {
    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.Playing);


    
    const handlePokemonNameSubmit = useCallback((
        userInput : string
    ) => {
        if (!pokemon) return;
        const isCorrect = pokemonService.isPokemonNameCorrect(pokemon.name, userInput);
        if (isCorrect) {
            setGameStatus(GameStatus.Correct);
    }else {
        setGameStatus(GameStatus.Wrong);
    }}, [pokemon])

    const loadNewPokemon = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setGameStatus(GameStatus.Playing);
        try {
            const randomPokemon = await pokemonService.getRandomPokemon();
            setPokemon(randomPokemon);
        } catch (err) {
            setError(err instanceof Error ? err.message : ' error');
        } finally {
            setIsLoading(false);
        }
    }, [])

    useEffect(() => {
        loadNewPokemon();
    }, [loadNewPokemon]);

    return {
        pokemon,
        isLoading,
        error,
        loadNewPokemon,
        handlePokemonNameSubmit,
        gameStatus
    };
}