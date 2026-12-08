import { useState } from "react";
import Card from "../ui/components/Card";


export default function Home(){

    const movies = [
        {name: "Joker", image: "/images/joker.jpg"},
        {name: "Avenger", image: "/images/image.png"},
        {name: "Silence", image: "/images/the silence.jpg"},
    ];

    const [search, setSearch] = useState("");
    const filterMovie = movies.filter((m) => m.name.toLocaleLowerCase().includes(search));

    return(
    <div className="min-h-screen bg-white p-3">

        <input onChange={(e) => setSearch(e.target.value)} type="search" className="border border-gray-200 px-4 py-2" placeholder="Search movies..." />

        <h2 className="m-3 text-xl font-bold text-black">
            Latest Update ›
        </h2>

        <p>Result: { filterMovie.length }</p>

        <div className="flex gap-3 overflow-x">
            {filterMovie.length > 0 ? filterMovie.map((m) => (
                <Card

                    title={m.name}
                    image={m.image}
                    />
            )) : (<p className=" w-full text-4xl flex justify-center text-gray-400">No movie</p>)}

        </div>


        <h2 className="m-3 text-xl font-bold text-black">
            Most Popular ›
        </h2>

        <div className="flex gap-3 overflow-x">
            <Card
            title="Joker"
            image="/images/joker.jpg"
            />

            <Card
            title="Avenger"
            image="/images/image.png"
            />

            <Card
            title="The silence of the lambs"
            image="/images/the silence.jpg"
            />

            <Card
            title="Moonlight"
            image="/images/moon.jpg"
            />
        </div>

    </div>       
        
    )
    
}