
import Image from "next/image";

export default function Register() {
    return (
        <main className="min-h-screen bg-white md:bg-[#EAF4FF] py-8 px-6 md:py-12 md:px-12 md:flex md:items-center md:justify-center">
            <div className="w-full md:flex md:w-[80%] md:max-w-5xl md:rounded-2xl md:bg-white md:shadow-lg md:shadow-blue-100">
                <div className="flex flex-col items-center w-full md:px-10 md:py-8 xl:px-8 xl:py-6 xl:flex-1">
                    <Image
                        src="/study-crib.png"
                        alt="Logo"
                        width={150}
                        height={150}
                    />

                    <h1 className="text-3xl font-bold text-[#334155] mb-10">
                        Create Account
                    </h1>

                    <form className="flex flex-col items-center w-full">

                        <label className="text-sm font-medium text-[#334155] self-start mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="rounded-lg w-full border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-5"
                        />

                        <label className="text-sm font-medium text-[#334155] self-start mb-2">
                            Username
                        </label>
                        <input
                            type="text"
                            placeholder="Username"
                            className="rounded-lg w-full border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-5"
                        />

                        <label className="text-sm font-medium text-[#334155] self-start mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Email"
                            className="rounded-lg w-full border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-5"
                        />

                        <label className="text-sm font-medium text-[#334155] self-start mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Password"
                            className="rounded-lg w-full border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-6"
                        />

                        <button
                            type="submit"
                            className="rounded-lg bg-[#6FADE0] hover:bg-[#5598D0] py-3 font-semibold text-white transition-colors w-full cursor-pointer"
                        >
                            Create Account
                        </button>

                    </form>

                    <div className="flex items-center gap-4 w-full mt-6 mb-6">
                        <div className="flex-1 h-px bg-[#D6EAFE]"></div>
                        <span className="font-medium text-[#64748B]">or</span>
                        <div className="flex-1 h-px bg-[#D6EAFE]"></div>
                    </div>

                    <div className="w-full">
                        <button
                            type="button"
                            className="flex rounded-lg border border-[#D6EAFE] bg-white w-full py-3 justify-center gap-[10px] items-center text-[#334155] font-medium transition-colors hover:bg-[#EAF4FF] hover:border-[#A7D0F5] cursor-pointer"
                        >
                            <Image
                                src="/google.png"
                                alt="Google"
                                width={25}
                                height={25}
                            />
                            Continue with Google
                        </button>
                    </div>

                    <p className="text-sm text-[#64748B] mt-6">
                        Already have an account?{" "}
                        <a
                            href="/auth/login"
                            className="font-semibold text-[#6FADE0] transition-colors hover:text-[#5598D0] hover:underline"
                        >
                            Login
                        </a>
                    </p>
                </div>
                <div className="hidden xl:flex xl:flex-1 flex-col items-center justify-center bg-gradient-to-br from-[#FFF0E5] to-[#EAF4FF] rounded-r-2xl px-10 py-12">
                    <Image
                        src="/study-animation.gif"
                        alt="Animated book and graduation cap"
                        width={500}
                        height={500}
                        unoptimized
                        className="object-contain mb-6"
                    />
                </div>
            </div>
        </main>
    );
}
