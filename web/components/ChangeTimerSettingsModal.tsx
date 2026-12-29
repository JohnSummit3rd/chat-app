"use client"

import Image from "next/image";
import { useState } from "react";

interface ChangeTimerSettingsModalProps {
    setChangeTimer: (value: boolean) => void;
}

export default function ChangeTimerSettingsModal({ setChangeTimer }: ChangeTimerSettingsModalProps) {
    const [selected, setSelected] = useState("25m");
    const [selectedTwo, setSelectedTwo] = useState("5m");
    const [focusCustom, setFocusCustom] = useState(false);
    const [focusCustomValue, setFocusCustomValue] = useState(0);
    const [breakCustom, setBreakCustom] = useState(false);
    const [breakCustomValue, setBreakCustomValue] = useState(0);
    const [rounds, setRounds] = useState<number | "">(1);
    const [closing, setClosing] = useState(false);

    const handleClose = () => {
        setClosing(true);

        setTimeout(() => {
            setChangeTimer(false);
        }, 300);
    };




    return (
        <main className={`bg-white p-5 fixed bottom-0 left-0 w-full rounded-t-xl z-50 ${closing ? "animate-slide-down" : "animate-slide-up"}`}>
            {/* Swipe indicator */}
            <div className="flex justify-center mb-4">
                <div className="w-12 h-1.5 rounded-full bg-[#D6EAFE]"></div>
            </div>

            <div className="top-section flex justify-between mb-5">
                <h1 className="font-bold">Timer settings</h1>
                <Image 
                    src="/close.png"
                    alt="close"
                    width={20}
                    height={16}
                    onClick={handleClose}
                />
            </div>
            <form action="">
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
                <label className="text-sm lg:text-base font-medium text-[#334155] self-start mb-3 xl:ml-[58px]">
                    Rounds
                </label>
                <div className="flex justify-between">
                    <div className="flex w-[40%] justify-between">
                        <button
                            type="button"
                            onClick={() => setRounds(prev => Number(prev) - 1)}
                            disabled={Number(rounds) <= 1}
                            className="h-11 w-11 rounded-lg border border-[#D6EAFE] text-[#334155] text-xl"
                        >
                            -
                        </button>
                        <input 
                            type="number" 
                            min={1}
                            value={rounds}
                            onChange={(e) => setRounds(Number(e.target.value))}
                            className="text-lg font-bold w-[15%] text-center"
                        />
                        <button
                            type="button"
                            onClick={() => setRounds(prev => Number(prev) + 1)}
                            className="h-11 w-11 rounded-lg border border-[#D6EAFE] text-[#334155] text-xl"
                        >
                            +
                        </button>
                    </div>
                    <div className="w-[55%] text-[13px] text-[#64748B]">
                        <p>One focus plus one break is a round</p>
                    </div>
                </div>
                <p className="mt-5 text-[13px] text-[#64748B]">Changes apply to everyone in the room</p>
                <div className="flex justify-between mt-5">
                    <button 
                        className="rounded-lg border border-[#D6EAFE] p-3 w-[48%] font-bold"
                    >
                        Cancel
                    </button>
                    <button
                        className="rounded-lg bg-[#6FADE0] w-[48%] font-bold"
                    >
                        Save
                    </button>
                </div>
            </form>
        </main>
    )
}