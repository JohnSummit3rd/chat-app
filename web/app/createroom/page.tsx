export default function CreateRoom () {
    return (
        <main className="min-h-screen p-5">
            <h1 className="font-bold text-xl">Create room</h1>
            
            <form>
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Room name
                </label>
                <input 
                    type="text" 
                    required
                    placeholder="e.g. HSC Maths Grind"
                    className="w-full px-5 py-3 border border-[#D6EAFE] rounded-lg mb-5"
                />
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Subject (optional)
                </label>
                <input 
                    type="text" 
                    required
                    placeholder="e.g. Maths, Biology, Coding"
                    className="w-full px-5 py-3 border border-[#D6EAFE] rounded-lg mb-5"
                />
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Who can join
                </label>
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Focus time
                </label>
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Break time
                </label>
            </form>
        </main>
    )
}