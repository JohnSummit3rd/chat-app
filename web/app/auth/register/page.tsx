"use client"

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation"

import ErrorModal from "@/components/ErrorModal";

export default function Register() {
    const [fullName, setFullname] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        fullName,
                        username,
                        email,
                        password,
                    }),
                }
            );

            const data = await response.json();
            
            if(!response.ok) {
                throw new Error(data.message || "Register failed");
            }

            console.log("Register Successful!", data);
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
        <main className="min-h-screen bg-white md:bg-[#EAF4FF] py-8 px-6 md:py-12 md:px-12 md:flex md:items-center md:justify-center">
            {error && (
                <ErrorModal
                    errorMessage={error}
                    onClose={() => setError("")}
                />
            )}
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

                    <form 
                        className="flex flex-col items-center w-full"
                        onSubmit={handleRegister}
                    >

                        <label className="text-sm font-medium text-[#334155] self-start mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="Full Name"
                            value={fullName}
                            onChange={(e) => setFullname(e.target.value)}
                            className="rounded-lg w-full border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-5"
                        />

                        <label className="text-sm font-medium text-[#334155] self-start mb-2">
                            Username
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="rounded-lg w-full border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-5"
                        />

                        <label className="text-sm font-medium text-[#334155] self-start mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            required
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="rounded-lg w-full border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-5"
                        />

                        <label className="text-sm font-medium text-[#334155] self-start mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            required
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="rounded-lg w-full border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-3"
                        />

                        <label className="text-sm font-medium text-[#334155] self-start mb-2">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            required
                            placeholder="Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="rounded-lg w-full border border-[#D6EAFE] bg-white px-4 py-3 text-[#334155] outline-none transition-colors placeholder:text-slate-400 focus:border-[#6FADE0] focus:ring-2 focus:ring-[#EAF4FF] mb-3"
                        />
                        <p className="text-xs text-[#94A3B8] self-start mt-[-12px] mb-5">
                            Password must be at least 8 characters.
                        </p>

                        <button
                            type="submit"
                            className="rounded-lg bg-[#6FADE0] hover:bg-[#5598D0] py-3 font-semibold text-white transition-colors w-full cursor-pointer"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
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
