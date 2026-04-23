import Hero from "./Hero";
import Categories from "./Categories";
import Project from "./Project";
import JoinUs from "./JoinUs";

export default function LandingPage(){
    return (
        <>
            <div className="max-w-7xl mx-auto">
                <Hero/>
                <Categories/>
                <Project/>
            </div>

            <JoinUs/>
        </>
    );
};
