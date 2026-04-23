import {activities} from "../../../mocks/activityMocker";

/**
 * list of talent activities
 * @returns activities lsit
 */
export default function ActivitiesList(){
    return (
        <ul className="mt-6 space-y-5">
            {activities.map((person, i) => (
                <li
                    key={i}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                    <ActivityCard person={person}/>
                </li>
            ))}
        </ul>
    );
};

/**
 * Card activity
 * @param {object} person user activity object 
 * @returns user activity
 */
function ActivityCard({person}){
    return (
        <>
        <div className="flex items-start gap-3">
            {/**Card Title */}
            <div 
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canary text-sm font-black uppercase text-charcoal"
            >
                {person.name.slice(0, 1)}
            </div>
            
            {/**Content */}
            <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <p className="text-sm font-black text-white">
                            {person.name}
                        </p>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
                            {person.time}
                        </p>
                    </div>
                    
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-canary" />
                    
                    </div>
                    <p className="text-sm font-medium leading-6 text-white/78">
                        <span className="text-white">{person.log}</span>{" • "}{person.status}
                    </p>
                    
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
                        {person.city}
                    </p>
                </div>
            </div>
        </>
    );
};