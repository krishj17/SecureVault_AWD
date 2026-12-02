import { Link } from "react-router";

function Home() {
    return (
        <div className="min-h-[calc(100vh-64px)]">

            {/* Hero Section */}
            <section className="border-b border-slate-200">
                <div className="container py-16 sm:py-20">
                    <div className="max-w-2xl">
                        <p className="mb-3 text-sm font-semibold text-blue-600">
                            Digital Legacy Vault
                        </p>

                        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                            Some things are too important to leave inaccessible.
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
                            Store important digital information in one place and
                            decide who should receive it. Your vault can be
                            automatically released to your chosen recipients if
                            you stop checking in.
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link to="/register" className="btn btn-primary">
                                Get Started
                            </Link>

                            <Link to="/login" className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                                Sign In
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="container py-14 sm:py-16">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
                            Why it matters
                        </p>

                        <h2 className="text-2xl font-semibold text-slate-900">
                            Your digital life doesn't stop being important.
                        </h2>
                    </div>

                    <div className="text-sm leading-7 text-slate-600">
                        <p>
                            We keep more of our lives online than ever before.
                            Important documents, personal instructions, account
                            details and memories are often stored digitally.
                        </p>

                        <p className="mt-4">
                            But what happens to that information if you are no
                            longer available to share it? Digital Legacy Vault
                            gives you a way to prepare for that possibility by
                            choosing what to store and who should receive it.
                        </p>
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="border-y border-slate-200 bg-slate-50">
                <div className="container py-14 sm:py-16">
                    <div className="mb-8 max-w-xl">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
                            What you can store
                        </p>

                        <h2 className="text-2xl font-semibold text-slate-900">
                            Information worth keeping accessible.
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            A vault can hold different kinds of information
                            depending on what you want your recipients to know.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                            <h3 className="font-semibold text-slate-900">
                                Important documents
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Instructions and references to important personal
                                or family documents.
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                            <h3 className="font-semibold text-slate-900">
                                Account information
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Details and instructions that help trusted people
                                understand your digital accounts.
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                            <h3 className="font-semibold text-slate-900">
                                Personal instructions
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Important notes, responsibilities or guidance
                                you want someone to receive.
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                            <h3 className="font-semibold text-slate-900">
                                Family information
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Information that may help your family manage
                                important matters.
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                            <h3 className="font-semibold text-slate-900">
                                Personal messages
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Messages or notes intended for specific people
                                in your life.
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                            <h3 className="font-semibold text-slate-900">
                                Other important information
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Anything else you want to organise and make
                                available to your chosen recipients.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="container py-14 sm:py-16">
                <div className="mb-8 max-w-xl">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
                        How it works
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900">
                        Set it up once. Check in periodically.
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                        You stay in control of your vault while you are active.
                        The release process follows the schedule you configure.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        {
                            number: "01",
                            title: "Create a vault",
                            description: "Give your vault a name and add the information you want to keep."
                        },
                        {
                            number: "02",
                            title: "Choose recipients",
                            description: "Add the email addresses of the people who should receive your vault."
                        },
                        {
                            number: "03",
                            title: "Set check-ins",
                            description: "Choose your check-in interval and the grace period."
                        },
                        {
                            number: "04",
                            title: "Automatic release",
                            description: "If you miss a check-in and the grace period expires, the vault is released to your recipients."
                        }
                    ].map((step) => (
                        <div key={step.number} className="border-l-2 border-blue-200 pl-4">
                            <p className="text-xs font-semibold text-blue-600">
                                {step.number}
                            </p>
                            <h3 className="mt-2 font-semibold text-slate-900">
                                {step.title}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Closing Section */}
            <section className="border-t border-slate-200 bg-slate-50">
                <div className="container py-12 sm:py-14">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-xl font-semibold text-slate-900">
                                Make a plan for the things that matter.
                            </h2>
                            <p className="mt-2 text-sm text-slate-600">
                                Start organising your digital legacy today.
                            </p>
                        </div>

                        <Link to="/register" className="btn btn-primary w-fit">
                            Create Your Vault
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white">
                <div className="container flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-semibold text-slate-800">
                        Digital Legacy Vault
                    </p>

                    <p className="text-xs text-slate-500">
                        Keep important information within reach of the people who matter.
                    </p>
                </div>
            </footer>

        </div>
    );
}

export default Home;