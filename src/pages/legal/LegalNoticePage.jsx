export default function LegalNoticePage() {
    return (
        <section className="bg-background">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 md:gap-14 md:py-16">
                <div className="flex max-w-3xl flex-col gap-4">
                    <span className="label-eyebrow bg-canary p-1 w-fit">Informations Légales</span>
                    <h1 className="text-4xl font-black uppercase leading-none text-charcoal sm:text-5xl md:text-6xl">
                        Mentions légales
                    </h1>
                    <p className="max-w-2xl text-sm font-medium leading-6 text-ink-soft sm:text-base">
                        Cette page concerne un site de démonstration conçu pour présenter des
                        compétences en développement web. Le projet ne propose aucun service
                        transactionnel, ne dispose d&apos;aucun backend métier et ne stocke pas
                        de données personnelles en base.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <article className="border-2 rounded-2xl flex flex-col gap-4 p-6">
                        <h2 className="text-2xl font-black uppercase text-charcoal">
                            Éditeur du site
                        </h2>
                        <div className="space-y-3 text-sm font-medium leading-6 text-ink-soft">
                            <p>
                                Site de démonstration réalisé par <span className="font-bold text-charcoal">BUJAUD Kilyann</span>.
                            </p>
                            <p>
                                Ce site a pour seule finalité de présenter un niveau de conception
                                front-end, d&apos;intégration UI et de structuration d&apos;une application web.
                            </p>
                            <p>
                                Ce site est un projet de démonstration. Les présentes mentions
                                légales sont fournies en cohérence avec sa nature non commerciale
                                et sans service utilisateur actif.
                            </p>
                        </div>
                    </article>

                    <article className="border-2 rounded-2xl flex flex-col gap-4 p-6">
                        <h2 className="text-2xl font-black uppercase text-charcoal">
                            Hébergement
                        </h2>
                        <div className="space-y-3 text-sm font-medium leading-6 text-ink-soft">
                            <p>
                                Hébergement assuré par <span className="font-bold text-charcoal">Vercel Inc.</span>
                            </p>
                            <p>
                                Vercel Inc.<br />
                                440 N Barranca Ave #4133<br />
                                Covina, CA 91723<br />
                                United States
                            </p>
                            <p>
                                Site web :{" "}
                                <a
                                    href="https://vercel.com"
                                    className="font-bold text-charcoal underline underline-offset-4 transition hover:text-canary"
                                >
                                    vercel.com
                                </a>
                            </p>
                        </div>
                    </article>

                    <article className="border-2 rounded-2xl flex flex-col gap-4 p-6">
                        <h2 className="text-2xl font-black uppercase text-charcoal">
                            Données personnelles
                        </h2>
                        <div className="space-y-3 text-sm font-medium leading-6 text-ink-soft">
                            <p>
                                Aucun compte utilisateur n&apos;est proposé sur ce site de démonstration.
                            </p>
                            <p>
                                Aucune base de données applicative n&apos;est utilisée et aucune donnée
                                personnelle n&apos;est volontairement collectée ou conservée via un backend.
                            </p>
                            <p>
                                En l&apos;état, le site fonctionne comme une vitrine front-end statique.
                            </p>
                        </div>
                    </article>

                    <article className="border-2 rounded-2xl flex flex-col gap-4 p-6">
                        <h2 className="text-2xl font-black uppercase text-charcoal">
                            Cookies et mesures d&apos;audience
                        </h2>
                        <div className="space-y-3 text-sm font-medium leading-6 text-ink-soft">
                            <p>
                                Le site ne dépose pas de cookies applicatifs destinés à créer un espace
                                membre ou à personnaliser une session utilisateur.
                            </p>
                            <p>
                                Des traitements techniques peuvent néanmoins être réalisés par
                                l&apos;hébergeur ou par le navigateur pour assurer le bon fonctionnement,
                                la sécurité ou les statistiques de diffusion.
                            </p>
                            <p>
                                Si vous ajoutez ultérieurement des outils d&apos;analyse ou de tracking,
                                une politique dédiée devra être mise à jour.
                            </p>
                        </div>
                    </article>
                    
                    <article className="border-2 rounded-2xl flex flex-col gap-4 p-6 lg:col-span-2">
                        <h2 className="text-2xl font-black uppercase text-charcoal">
                            Propriété intellectuelle
                        </h2>
                        <div className="grid gap-4 text-sm font-medium leading-6 text-ink-soft md:grid-cols-2">
                            <p>
                                Les éléments visuels, le design, la structure d&apos;interface, les textes
                                de démonstration et le code source original de ce projet sont protégés
                                par le droit d&apos;auteur, sauf mention contraire.
                            </p>
                            <p>
                                Toute reproduction, adaptation ou réutilisation substantielle sans
                                autorisation préalable peut être interdite. Les bibliothèques, polices,
                                images ou dépendances tierces restent soumises à leurs licences respectives.
                            </p>
                        </div>
                    </article>

                    <article className="glass-yellow flex flex-col gap-3 border rounded-2xl p-6 lg:col-span-2">
                        <p className="label-eyebrow">Note</p>
                        <p className="max-w-4xl text-sm font-medium leading-6 text-ink sm:text-base">
                            Cette rédaction est adaptée à un portfolio ou à une démo technique front-end.
                            Les informations présentées sur cette page correspondent à la nature actuelle
                            du projet. Elles pourront être complétées ou mises à jour si le site évolue
                            vers une publication personnelle ou professionnelle plus large.
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
};
