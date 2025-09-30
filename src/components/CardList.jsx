import {NavLink} from "react-router";

function CardList() {
    return (
        <div className="mx-auto max-w-4xl p-6">
            <div className="relative rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-brown/10">
                <div>
                    <h2 className="text-2xl font-bold text-brown">Deployed honeypots</h2>
                    <p className="mt-1 text-sm text-zinc-600">Access logs from your honeypots.</p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-1">
                    <NavLink to="/ssh" className="group">
                        <div className="flex h-full items-stretch gap-4 rounded-xl p-5 shadow-sm ring-1 ring-brown/10 bg-white transition transform hover:-translate-y-1 hover:shadow-lg">
                            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-brown to-orange text-white font-semibold text-sm">
                                SSH
                            </div>
                            <div className="flex flex-1 flex-col justify-center">
                                <h3 className="text-lg font-semibold text-brown group-hover:text-orange">SSH LLM Based Honeypot</h3>
                                <p className="mt-1 text-sm text-zinc-500">Live credential attempts streamed from your honeypot.</p>
                            </div>
                            <div className="hidden sm:flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="h-5 w-5 text-zinc-400 group-hover:text-brown">
                                    <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L8.94 8 6.22 5.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </NavLink>
                </div>
            </div>
        </div>

    )
}

export default CardList;