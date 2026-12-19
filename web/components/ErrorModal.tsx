import Image from "next/image";

type ErrorModalProps = {
    errorMessage: string;
    onClose: () => void;
};

export default function ErrorModal({ errorMessage, onClose }: ErrorModalProps) {
    return (
        <main className="fixed inset-0 z-50  bg-slate-900/40 w-full h-screen flex items-end lg:items-center lg:justify-center">
            <div className="bg-white w-full lg:w-[60%] xl:w-[35%] min-h-[33%] flex flex-col items-center p-8 rounded-t-3xl lg:rounded-3xl shadow-lg shadow-blue-100">
                <Image
                    src="/crying-study-crib.png"
                    alt="logo crying"
                    width={100}
                    height={100}
                    className="w-[180px] h-[150px] mb-4"
                />
                <h1 className="text-2xl font-bold text-[#334155] text-center mb-3">Oops! Something went wrong</h1>
                <h1 className="text-[#64748B] text-center text-sm mb-8">{errorMessage}</h1>
                <div className="buttons flex gap-5 w-full">
                    <button                    
                        onClick={onClose}
                        className="w-full rounded-lg border border-[#D6EAFE] bg-white py-3 font-semibold text-[#334155] transition-colors hover:bg-[#EAF4FF] hover:border-[#A7D0F5] cursor-pointer">
                            Close
                    </button>
                    <button
                        className="w-full rounded-lg bg-[#6FADE0] hover:bg-[#5598D0] py-3 font-semibold text-white transition-colors cursor-pointer"
                    >
                        Try again
                    </button>
                </div>
            </div>
        </main>
    )
}