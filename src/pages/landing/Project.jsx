import UserActivities from "./projects/UserActivities";
import ProjectList from "./projects/ProjectList";


/**
 * Project section with project and people online
 * @returns project section
 */
export default function Project(){
    return (
        <section className="min-h-screen px-4 py-16 md:py-20">

            {/**Section name */}
            <p className="uppercase text-xs font-black tracking-widest">Projets en direct</p>

            {/**Section content */}
            <div className="flex flex-col md:flex-row w-full gap-4">
                
                {/**Project list */}
                <div className="mt-4 flex flex-col gap-5 md:mt-6 md:gap-8 justify-between ">

                    <h2 className="max-w-4xl font-display font-black uppercase tracking-tight text-foreground text-2xl lg:text-5xl">
                        Publié au cours des dernières 24 heures
                    </h2>
                    
                    {/**H24 projects list */}
                    <ProjectList/>

                </div>

                {/**Activity list */}
                <UserActivities/>
            </div>
        </section>
    );
};