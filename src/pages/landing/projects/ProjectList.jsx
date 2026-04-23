import { projects } from "../../../mocks/projectMocker";
import {ArrowUpRight} from "lucide-react";

/**
 * List of recent projects
 * @returns project list
 */
export default function ProjectList(){
    return (
        <div className="flex flex-col gap-4">
            {projects.map((project, i) => (
                <CardProject 
                key={i} 
                modelProject={project}
                />
            ))}
        </div>
    );
};


/**
 * Project card
 * @param {object} modelProject project data
 * @returns project card
 */
export function CardProject({ modelProject }){
    const { job, city, country, title, desc, amount, duration,apply } = modelProject;

    return (
        <div
            className="group flex h-full w-full cursor-pointer flex-col gap-3 rounded-2xl border border-border/40
            bg-muted/90 p-5 shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-border/70
            hover:bg-white hover:shadow-lg md:p-6"
        >

            {/**Card Header */}
            <div className="flex items-start justify-between gap-4">
                <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center rounded-full bg-canary px-3 py-1 text-xs font-black uppercase tracking-[0.24em] text-canary-foreground">
                            {job}
                        </span>

                        <span className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
                            {city} - {country}
                        </span>
                    </div>
                </div>

                <ArrowUpRight
                    className="text-muted-foreground transition-transform duration-200
                    group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-canary"
                />
            </div>


            {/**Card Content */}
            <div className="max-w-4xl space-y-3">
                <h4 className="max-w-3xl text-2xl font-black leading-tight md:text-3xl">
                    {title}
                </h4>

                <p className="max-w-3xl text-sm font-bold text-muted-foreground">
                    {desc}
                </p>
            </div>

            {/**Card footer */}
            <div className="flex flex-col gap-4 border-t border-border/50 pt-4 md:flex-row md:items-end md:justify-between">
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    <li>{amount}</li>
                    <li>{duration}</li>
                    <li>{apply}</li>
                </ul>

                <p className="text-sm font-semibold text-foreground">
                    Voir le projet
                </p>
            </div>
        </div>
    );
};