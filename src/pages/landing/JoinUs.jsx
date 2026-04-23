import {ArrowRight} from "lucide-react";

export default function JoinUs(){
    return (
        <section className="bg-canary px-4 py-16 md:py-20">
            
            {/**Main content */}
            <div className="flex flex-col w-full items-center justify-between gap-10">

                {/**Title */}
                <h3 className="max-w-2xl text-center font-black uppercase text-4xl md:text-7xl">
                    Votre prochain grand projet est à portée de main.
                </h3>

                <p className="max-w-xl text-center font-medium leading-relaxed 
                text-muted-foreground/80 sm:text-sm md:text-lg"
                >
                    Rejoignez plus de 92 000 designers, développeurs et stratèges qui travaillent au-delà des frontières.
                </p>

                {/**Button content */}
                <div className="flex gap-5 flex-col md:flex-row">

                    {/**Browser button */}
                    <button 
                        className="flex flex-row gap-2 items-center bg-foreground p-5 text-white font-bold text-sm uppercase tracking-wide
                        rounded-xl shadow-xl hover:bg-foreground/70 cursor-pointer duration-300 transition-colors"
                        onClick={() => ""}
                    >
                        Naviguer entre les projets
                        
                        <ArrowRight className="text-white h-5 w-5"/>
                    </button>
                    
                    {/**Dashboard button */}
                    <button 
                        className="bg-white p-5 text-black border-2 font-bold text-sm uppercase tracking-wide
                        rounded-xl shadow-xl hover:bg-foreground hover:text-white cursor-pointer duration-400 transition-colors"
                        onClick={() => ""}
                    >
                        Ouvrir le Dashboard
                    </button>
                </div>
            </div>
            
        </section>
    );
};