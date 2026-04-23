import Header from "../components/Header";
import Footer from "../components/Footer";

export default function DefaultLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col">
            <Header/>

            <main className="flex-1">
                {children}
            </main>

            <Footer/>

            {/**Demonstration info */}
            <div className="fixed right-3 bottom-3 z-40 sm:right-5 sm:bottom-5">
                <p className="border rounded-xl bg-canary px-3 py-2 text-xs md:text-sm font-black uppercase tracking-wide">
                    Site de démo
                </p>
            </div>
        </div>
    );
}
