"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import ErrorModal from "@/components/ErrorModal";

export default function Login() {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        identifier, 
                        password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            console.log("Login Successful!", data);
            localStorage.setItem("token", data.token);
            router.push("/dashboard");
        } catch (error) {
            setError(
                error instanceof Error ? error.message : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-white md:bg-[#EAF4FF] py-8 px-6 md:py-24 md:px-24 xl:py-12 xl:px-12 md:flex md:items-center md:justify-center">  
            {error && (
                <ErrorModal
                    errorMessage={error}
                    onClose={() => setError("")}
                />
            )}
            <div className="w-full md:flex md:w-[80%] md:rounded-2xl md:bg-white md:shadow-lg md:shadow-blue-100 md:overflow-hidden lg:w-[90%]">
                <div className="flex flex-col items-center w-full px-6 py-6 md:px-10 md:py-8 xl:px-8 xl:py-6 xl:flex-1">
                    <Image
                        src="/study-crib.png"
                        alt="Logo"
                        width={150}
                        height={150}
                    />

                    <h1 className="text-3xl lg:text-4xl  font-bold text-[#334155] mb-10">
                        Login
                    </h1>

                    <form 
                        className="flex flex-col items-center w-full"
                        onSubmit={handleLogin}
                    >

                        <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-2 xl:ml-[58px]">
                            Email or Username
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="Email or Username"
                            value={identifier}
                            onChange={(e) => setIdentifier(e.target.value)}
                            className="rounded-lg w-full xl:w-[80%] border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-5"
                        />

                        <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-2 xl:ml-[58px]">
                            Password
                        </label>
                        <input
                            type="password"
                            required
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="rounded-lg w-full xl:w-[80%] border border-[#D6EAFE] bg-white px-4 py-3 lg:py-3.5 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-6"
                        />

                        <button
                            type="submit"
                            className="rounded-lg bg-[#6FADE0] xl:w-[80%] hover:bg-[#5598D0] py-3 font-semibold text-white transition-colors w-full cursor-pointer"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    <div className="flex items-center gap-4 w-full xl:w-[80%] mt-6 mb-6">
                        <div className="flex-1 h-px bg-[#D6EAFE]"></div>
                        <span className="font-medium text-[#64748B]">or</span>
                        <div className="flex-1 h-px bg-[#D6EAFE]"></div>
                    </div>

                    <div className="w-full xl:w-[80%]">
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
                        Don't have an account?{" "}
                        <a
                            href="/auth/register"
                            className="font-semibold text-[#6FADE0] transition-colors hover:text-[#5598D0] hover:underline"
                        >
                            Sign up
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
