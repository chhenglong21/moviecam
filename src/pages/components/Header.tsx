import { Home } from "lucide-react";
import { Link } from "react-router";

export default function Header(){
    return (
        <header className="bg-blue-500 px-8 py-6 flex justify-between">
            <h1 className="text-white">logo.</h1>

            <nav className=" flex space-x-4 text-white ">
                <Link className="flex gap-2" to="/">
                    <Home/> Home
                </Link>
                <Link to="/about">About</Link>
            </nav>
        </header>
    )
}