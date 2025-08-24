import { motion } from "framer-motion";

const memories = [
    {
        id: 1,
        gif: "pic-11.gif", // or saree.gif
        text: "That day when you wore the saree... honestly, you looked absolutely stunning. The elegance, the smile, everything about you that day was just beautiful — and it’s still one of my favorite memories of you.",
        direction: "right",
    },
    {
        id: 2,
        image: "pic-2.jpg", // or haircut.gif
        text: "After your haircut — you kept saying it didn’t look good, but Lucky, it suited you so perfectly. You looked so fresh, confident, and honestly… really beautiful. I wish you could’ve seen yourself the way I saw you that day.",
        direction: "left",
    },
    {
        id: 3,
        image: "pic-3.jpg",
        text: "This one goes way back — when you were 13 or 14. A little chubby, maybe 😅, but honestly, that’s what makes it so special. It’s cute, it’s real, and it reminds me how much you’ve grown since then.",
        direction: "right",
    },
];


export default function JourneyGallery() {
    return (
        <section className="w-full bg-twilightLilac py-20 px-6">
            <h2 className="text-4xl font-fancy text-center text-indigo mb-16">
                Our Journey Together 📸
            </h2>

            <div className="space-y-32">
                {memories.map(({ id, image, gif, text, direction }) => (
                    <motion.div
                        key={id}
                        initial={{ opacity: 0, x: direction === "left" ? -100 : 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className={`flex flex-col md:flex-row ${direction === "left" ? "md:flex-row-reverse" : ""
                            } items-center gap-10`}
                    >
                        <div className="flex-shrink-0 w-full md:w-1/2 max-w-lg shadow-xl rounded-xl overflow-hidden border-4 border-mauve">
                            {gif ? (
                                <img
                                    src={gif}
                                    alt="Memory GIF"
                                    className="w-full h-auto object-cover"
                                />
                            ) : image ? (
                                <img
                                    src={image}
                                    alt="Memory"
                                    className="w-full h-auto object-cover"
                                />
                            ) : null}
                        </div>



                        {/* Text */}
                        <p className="md:w-1/2 text-xl font-light text-mauve text-center md:text-left">
                            {text}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
