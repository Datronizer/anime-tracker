import { useState, useEffect, type JSX } from "react";
import { get } from "../Fetch";

export function Browse(): JSX.Element
{
    const [anime, setAnime] = useState<any[]>([]);

    const getThisSeason = async () =>
    {
        const res = await get('https://api.jikan.moe/v4/seasons/now');
        if (res)
        {
            setAnime(res.data);
        }
    };

    useEffect(() =>
    {
        getThisSeason();
    }, []);

    useEffect(() =>
    {
        if (anime)
        {
            console.log('Anime state updated:', anime);
        }
    }, [anime]);


    const movies = anime.filter((show) => show.type === 'Movie');
    const series = anime.filter((show) => show.type === 'TV');
    const ova = anime.filter((show) => show.type === 'OVA');

    return (
        <div>
            <h1>Popular anime this season</h1>
            <div>There are currently {anime.length} animes this season</div>
            <div>
                Movies
                <ul>
                    {movies.map((show) => (
                        <li key={show.mal_id}>
                            <a href={`/anime/${show.mal_id}`}>{show.title}</a>
                            <ul>
                                <li>Episodes: {show.episodes}</li>
                                <li>Score: {show.score ?? "Pending"}</li>
                            </ul>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                Series
                <ul>
                    {series.map((show) => (
                        <li key={show.mal_id}>
                            <a href={`/anime/${show.mal_id}`}>{show.title}</a>
                            <ul>
                                <li>Episodes: {show.episodes}</li>
                                <li>Score: {show.score ?? "Pending"}</li>
                            </ul>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                OVA
                {ova.map((show) => (
                    <li key={show.mal_id}>
                        <a href={`/anime/${show.mal_id}`}>{show.title}</a>
                        <ul>
                            <li>Episodes: {show.episodes}</li>
                            <li>Score: {show.score ?? "Pending"}</li>
                        </ul>
                    </li>
                ))}
            </div>
        </div>
    )
}