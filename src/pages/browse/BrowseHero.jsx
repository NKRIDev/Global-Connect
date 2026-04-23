export default function BrowseHero(){
    return (
        <section className="min-h-screen px-4 py-16 md:py-20 bg-foreground">

            <div className="flex flex-col gap-8">

                {/**Title page */}
                <div className="flex flex-col gap-4">
                    {/**Subtitle */}
                    <p className="text-xs md:text-sm font-black uppercase tracking-widest text-canary">
                        Explorer le monde
                    </p>

                    {/**Title */}
                    <h2 className="max-w-2xl font-black uppercase tracking-tight text-white text-3xl lg:text-5xl">
                        4 820 projets ouverts. <span className="text-canary">Choisissez votre continent.</span>
                    </h2>
                </div>

                {/**Description */}
                <p className="max-w-lg text-xs md:text-sm text-muted-foreground font-medium">
                    Cliquez sur une zone d'intérêt pour filtrer le flux. Faites glisser pour faire pivoter. 
                    Chaque marqueur représente une ville avec des informations en cours.
                </p>

                <div>

                    <div>
                        <p className="text-white">184</p>
                        <p className="text-muted-foreground uppercase font-medium font-xs">Pays</p>
                    </div>

                    <div>
                        <p>14</p>
                        <p>Points</p>
                    </div>

                    <div>
                        <p>92K</p>
                        <p>talents</p>
                    </div>
                </div>
            </div>

        </section>
    );
};