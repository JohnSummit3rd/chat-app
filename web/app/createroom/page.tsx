"use client"

import { useState } from "react"
import { useRouter } from "next/navigation";

import ErrorModal from "@/components/ErrorModal";

export default function CreateRoom () {
    const [name, setName] = useState("");
    const [subject, setSubject] = useState("");
    const [isPrivate, setIsPrivate] = useState(false);
    const [selected, setSelected] = useState("25m");
    const [selectedTwo, setSelectedTwo] = useState("5m");
    const [focusCustom, setFocusCustom] = useState(false);
    const [focusCustomValue, setFocusCustomValue] = useState(0);
    const [breakCustom, setBreakCustom] = useState(false);
    const [breakCustomValue, setBreakCustomValue] = useState(0);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleCreateRoom = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/rooms/createRoom`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json", 
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    },
                    body: JSON.stringify({
                        name,
                        subject,
                        isPrivate,
                        focusTime: focusCustom ? focusCustomValue : Number(selected.replace("m", "")),
                        breakTime: breakCustom ? breakCustomValue : Number(selectedTwo.replace("m", "")),
                    }),
                }
            );

            const data = await response.json();

            if(!response.ok) {
                throw new Error(data.message || "Room creation failed");
            }

            console.log("Room creation successful", data);
            
            setName("");
            setSubject("");
            setSelected("25m");
            setSelectedTwo("5m");
            setFocusCustom(false);
            setBreakCustom(false);
            setFocusCustomValue(0);
            setBreakCustomValue(0);
            setIsPrivate(false);

            router.push("/dashboard");
        } catch(error) {
            setError(
                error instanceof Error ? error.message : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen p-5">
            {error && (
                <ErrorModal 
                    errorMessage={error}
                    onClose={() => setError("")}
                />
            )}
            <h1 className="font-bold text-xl mb-5">Create room</h1>
            
            <form
                onSubmit={handleCreateRoom}
            >
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Room name
                </label>
                <input 
                    type="text" 
                    required
                    placeholder="e.g. HSC Maths Grind"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-5 py-3 border border-[#D6EAFE] rounded-lg mb-5"
                />
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Subject
                </label>
                <input 
                    type="text" 
                    required
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Maths, Biology, Coding"
                    value={subject}
                    className="w-full px-5 py-3 border border-[#D6EAFE] rounded-lg mb-5"
                />
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Who can join
                </label>
                <label className="flex items-start gap-3 mb-3 rounded-xl border border-[#D6EAFE] bg-white p-3.5 has-[:checked]:border-[#6FADE0] has-[:checked]:bg-[#EAF4FF]">
                    <input 
                        type="radio"
                        name="privacy"
                        checked={!isPrivate}
                        onChange={() => setIsPrivate(false)}
                        className="mt-[3px] h-[18px] w-[18px] flex-none accent-[#2A6AA3]"
                    />
                    <span>
                        <span className="block text-[15px] font-semibold">Public</span>
                        <span className="mt-0.5 block text-[13px] text-[#64748B]">
                            Anyone can find the room and join
                        </span>
                    </span>
                </label>
                <label className="flex items-start gap-3 mb-5 rounded-xl border border-[#D6EAFE] bg-white p-3.5 has-[:checked]:border-[#6FADE0] has-[:checked]:bg-[#EAF4FF]">
                    <input 
                        type="radio"
                        name="privacy"
                        checked={isPrivate}
                        onChange={() => setIsPrivate(true)}
                        className="mt-[3px] h-[18px] w-[18px] flex-none accent-[#2A6AA3]"
                    />
                    <span>
                        <span className="block text-[15px] font-semibold">Private</span>
                        <span className="mt-0.5 block text-[13px] text-[#64748B]">
                            Only people with your code or link
                        </span>
                    </span>
                </label>
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Focus time
                </label>
                <div className="flex gap-3 mb-3 w-full">
                    <button 
                        className={`focus-time-btns font-bold border border-[#D6EAFE] flex-1 py-3 rounded-lg ${selected === "25m" ? "bg-[#6FADE0]" : "bg-white" }`}
                        type="button"
                        onClick={() => {
                            setSelected("25m");
                            setFocusCustom(false);
                        }}
                    >
                        25m
                    </button>
                    <button 
                        className={`focus-time-btns font-bold border border-[#D6EAFE] flex-1 py-3 rounded-lg ${selected === "45m" ? "bg-[#6FADE0]" : "bg-white" }`}
                        type="button"
                        onClick={() => {
                            setSelected("45m");
                            setFocusCustom(false);
                        }}
                    >
                        45m
                    </button>
                    <button 
                        className={`focus-time-btns font-bold border border-[#D6EAFE] flex-1 py-3 rounded-lg ${selected === "50m" ? "bg-[#6FADE0]" : "bg-white" }`}
                        type="button"
                        onClick={() => {
                            setSelected("50m");
                            setFocusCustom(false);
                        }}
                    >
                        50m
                    </button>
                    <button 
                        className={`focus-time-btns font-bold border border-[#D6EAFE] flex-1 py-3 rounded-lg ${focusCustom ? "bg-[#6FADE0]" : "bg-white" }`}
                        type="button"
                        onClick={() => {
                            setFocusCustom(true);
                            setSelected("");
                        }}
                    >
                        Custom
                    </button>
                </div>
                <div className={`${!focusCustom ? "hidden" : "flex w-[70%] gap-3 items-center mb-3"}`}>
                    <input 
                        type="number" 
                        className="border border-[#D6EAFE] py-3 rounded-lg flex-1 w-20 px-2"
                        min={5}
                        max={120}
                        step={1}
                        required={focusCustom}
                        value={focusCustomValue || ""}
                        onChange={(e) => setFocusCustomValue(Number(e.target.value))}
                    />
                    <span className="text-[#64748B]">minutes (5 to 120)</span>
                </div>

                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Break time
                </label>
                <div className="flex gap-3 w-full mb-3">
                    <button 
                        className={`focus-time-btns font-bold border border-[#D6EAFE] flex-1 py-3 rounded-lg ${selectedTwo === "5m" ? "bg-[#6FADE0]" : "bg-white" }`}
                        type="button"
                        onClick={() => {
                            setSelectedTwo("5m");
                            setBreakCustom(false);
                        }}
                    >
                        5m
                    </button>
                    <button 
                        className={`focus-time-btns font-bold border border-[#D6EAFE] flex-1 py-3 rounded-lg ${selectedTwo === "10m" ? "bg-[#6FADE0]" : "bg-white" }`}
                        type="button"
                        onClick={() => {
                            setSelectedTwo("10m");
                            setBreakCustom(false);
                        }}
                    >
                        10m
                    </button>
                    <button 
                        className={`focus-time-btns font-bold border border-[#D6EAFE] flex-1 py-3 rounded-lg ${selectedTwo === "15m" ? "bg-[#6FADE0]" : "bg-white" }`}
                        type="button"
                        onClick={() => {
                            setSelectedTwo("15m");
                            setBreakCustom(false);
                        }}
                    >
                        15m
                    </button>
                    <button 
                        className={`focus-time-btns font-bold border border-[#D6EAFE] flex-1 py-3 rounded-lg ${breakCustom ? "bg-[#6FADE0]" : "bg-white" }`}
                        type="button"
                        onClick={() => {
                            setBreakCustom(true);
                            setSelectedTwo("");
                        }}
                    >
                        Custom
                    </button>
                </div>
                <div className={`${!breakCustom ? "hidden" : "flex w-[70%] gap-3 items-center"}`}>
                    <input 
                        type="number" 
                        min={5}
                        max={120}
                        step={1}
                        required={breakCustom}
                        value={breakCustomValue || ""}
                        className="border border-[#D6EAFE] py-3 rounded-lg flex-1 w-20 px-2"
                        onChange={(e) => setBreakCustomValue(Number(e.target.value))}
                    />
                    <span className="text-[#64748B]">minutes (5 to 120)</span>
                </div>

                <div className="fixed bottom-0 left-0 w-full border-t border-[#D6EAFE] bg-white p-5">
                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl flex items-center justify-center py-3 font-bold bg-[#6FADE0]"
                    >
                        {loading ? "Creating..." : "Create Room"}
                    </button>
                </div>
            </form>
        </main>
    )
}