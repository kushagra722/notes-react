// import React from 'react';

const App = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <main className="mx-auto max-w-5xl px-4 py-8">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        My Notes
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Create and manage your notes.
                    </p>
                </div>

                {/* Add Note Form */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Title
                        </label>

                        <input
                            type="text"
                            placeholder="Enter note title"
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:ring-2"
                        />
                    </div>

                    <div className="mt-4">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Description
                        </label>

                        <textarea
                            rows="4"
                            placeholder="Write your note..."
                            className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2"
                        />
                    </div>

                    <div className="mt-4 flex justify-end">
                        <button className="rounded-lg bg-black px-5 py-2.5 font-medium text-white hover:bg-gray-800">
                            Add Note
                        </button>
                    </div>
                </div>

                {/* Notes */}
                <section className="mt-10">

                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-xl font-semibold">
                            Your Notes
                        </h2>

                        <span className="text-sm text-gray-500">
                            3 notes
                        </span>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                        {/* Card */}
                        <div className="rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md">

                            <div className="flex items-start justify-between gap-4">
                                <h3 className="text-lg font-semibold">
                                    Learn Tailwind
                                </h3>

                                <button className="text-sm text-gray-400 hover:text-red-500">
                                    Delete
                                </button>
                            </div>

                            <p className="mt-3 text-sm leading-6 text-gray-600">
                                Practice Tailwind CSS every day and build
                                small UI components.
                            </p>

                            <div className="mt-5 border-t pt-3 text-xs text-gray-400">
                                Aug 23, 2026
                            </div>

                        </div>

                    </div>
                </section>

            </main>
        </div>
    );
};

export default App;
