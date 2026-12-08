type CardProps = {
    title: string;
    image: string;
};

export default function Card({title, image}: CardProps){
    return (
        <div className="bg-gray-200 rounded-lg">
            <img
                src={image}
                alt={title}
                className="w-full h-[300px] object-cover"
            />

            <h3 className="p-2 text-black font-semibold">
                {title}
            </h3>
        </div>
    )
}