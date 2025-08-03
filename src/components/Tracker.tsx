import { useState, type JSX } from 'react';


/**
 * This page shows you what anime you are currently tracking
 * Click on the checkbox to mark an anime as watched
 * Click on the anime title to go to its page
 */
export function Tracker(): JSX.Element
{
    const [anime, setAnime] = useState<any[]>([]);

    const getUsersTrackedAnime = async () =>
    {
        // TODO
    }

    return (
        <div>
            <h1>Currently Tracking</h1>
            <div>You are currently tracking {anime.length} show(s)</div>
            <table className="table-auto">
                <thead>
                    <tr>
                        <th className="p-8">Watched</th>
                        <th className="p-8">Title</th>
                        <th className="p-8">Release Time</th>
                        <th className="p-8"># of Episodes </th>
                    </tr>
                </thead>
                <tbody>
                    {anime.map((show) => (
                        <tr key={show.id}>
                            <td>
                                <input type="checkbox" />
                            </td>
                            <td>
                                <a href={`/anime/${show.id}`}>{show.title}</a>
                            </td>
                            <td>{show.release_time}</td>
                            <td>{show.episodes}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <a>Add more anime</a>
        </div>
    )
}