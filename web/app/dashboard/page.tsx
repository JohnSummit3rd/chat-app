"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Image from "next/image";
import { Room } from "@/types/room";


import Navbar from "@/components/Navbar";
import DashboardRoom from "@/components/DashboardRoom";


type User = {
    id: string;
    fullName: string;
    username: string;
    email: string;
};

export default function Dashboard() {
    const [user, setUser] = useState<User | null>(null);
    const [todayIndex, setTodayIndex] = useState<number | null>(null);
    const [rooms, setRooms] = useState<Room[]>([]);

    const router = useRouter();

    const fetchRooms = async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/rooms/getRooms`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    },
                }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch rooms");
            }

            setRooms(data.rooms);
        } catch(error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchRooms();
    }, []);

    useEffect(() => {
        console.log(rooms);
    }, [rooms]);

    useEffect(() => {
        const getUser = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                return;
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                localStorage.removeItem("token");
                return;
            }

            const data = await response.json();

            setUser(data.user);
        };

        getUser();
    }, []);

    useEffect(() => {
        const index = (new Date().getDay() + 6) % 7;
        setTodayIndex(index);
    })

    const firstLetter = user?.fullName.charAt(0);
    const firstName = user?.fullName.split(" ")[0];

    const days = [
        { label: "M", minutes: 90 },
        { label: "T", minutes: 140 },
        { label: "W", minutes: 55 },
        { label: "T", minutes: 160 },
        { label: "F", minutes: 135 },
        { label: "S", minutes: 0 },
        { label: "S", minutes: 0 },
    ]

    const maxMinutes = Math.max(...days.map((d) => d.minutes), 1);

    return (
        <main className="min-h-screen bg-[#EAF4FF] p-5">
            <div className="top-sections flex justify-between">
                <div className="flex gap-3">
                    <div className="w-[44px] h-[44px] bg-[#6FADE0] rounded-full font-bold flex items-center justify-center">
                        <h1>{firstLetter}</h1>
                    </div>
                    <div className="mt-1">
                        <p className="text-[13px] text-[#64748B] leading-none">Good evening</p>
                        <p className="text-lg font-bold">{firstName}</p>
                    </div>
                </div>
                <div className="w-[44px] h-[44px] bg-white rounded-full flex items-center justify-center">
                    <Image
                        src="/notification.png"
                        alt="Bell"
                        width={20}
                        height={20}
                    />
                </div>
            </div>

            {/* Studied Today Section */}
            <div className="studied-today w-full h-[211px] mt-5 border border-[#D6EAFE] rounded-2xl bg-gradient-to-br from-[#FFF0E5] to-[#EAF4FF] p-3 text-[#334155]">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-[13px] text-[#526075]">Studied today</p>
                        <p className="mt-0.5 text-4xl font-bold leading-[1.1]">2h 15m</p>
                    </div>
                    <div className="rounded-full border border-[#D6EAFE] bg-white px-3 py-1.5 text-[13px] font-semibold">
                        <p>6-day-streak</p>
                    </div>
                </div>

                <div className="h-2 rounded bg-white mt-3">
                    <div className="h-2 w-[56%] rounded bg-[#5598D0]" />
                </div>
                <div className="flex justify-between text-xs text-[#526075]">
                    <span>Daily goal: 4h</span>
                    <span>1h 45m to go</span>
                </div>

                {/* Daily progress block */}
                <div className="flex h-9 items-end justify-between px-1 mt-6">
                    {days.map((d, i) => (
                        <div
                        key={i}
                        className={`w-5 rounded ${i === todayIndex ? "bg-[#5598D0]" : "bg-[#A7D0F5]"}`}
                        style={{ height: Math.max((d.minutes / maxMinutes) * 36, 4) }}
                        />
                    ))}
                </div>
                <div className="flex justify-between px-1 text-[11px] text-[#526075]">
                    {days.map((d, i) => (
                        <span
                        key={i}
                        className={`w-5 text-center ${i === todayIndex ? "font-bold text-[#334155]" : ""}`}
                        >
                        {d.label}
                        </span>
                    ))}
                </div>
            </div>

            {/* Create room and join with code buttons */}
            <div className="flex justify-between mt-5">
                <button 
                    className="w-[45%] bg-[#6FADE0] text-[#0F2A47] text-[15px] font-semibold h-12 rounded-lg transition-colors hover:bg-[#5598D0]"
                    onClick={() => router.push("/createroom")}
                >
                    Create Room
                </button>
                <button className="w-[45%] bg-white border border-[#D6EAFE] text-[#0F2A47] text-[15px] font-semibold h-12 rounded-lg transition-colors hover:bg-[#EAF4FF] hover:border-[#A7D0F5]">
                    Join with code
                </button>
            </div>

            {/* Live study rooms */}
            <div className="flex justify-between mt-5 mb-3">
                <h1 className="font-bold text-[17px] text-[#334155]">Study rooms</h1>
                <h1 className="text-[13px] font-semibold text-[#2A6AA3]">See all</h1>
            </div>
            
            {/* Study rooms */}
            {rooms.length === 0 ? (
                <div className="empty-study-rooms-state bg-white flex flex-col items-center px-10 py-6 rounded-xl border border-[#D6EAFE]">
                    <Image
                        src="/puppy-eyes-study-crib.png"
                        alt="puppy-eyes-logo"
                        width={100}
                        height={100}
                    />
                        
                    <h1 className="font-bold ">No study rooms yet</h1>
                    <p className="text-center mb-3 text-[#64748B] text-[13px]">Create a room and invite friends, or join one with a code. Rooms you join will show up here.</p>
                    <button 
                        onClick={() => router.push("/createroom")}
                        className="w-[70%] bg-[#6FADE0] text-[#0F2A47] text-[15px] font-semibold h-12 rounded-lg transition-colors hover:bg-[#5598D0]"
                    >
                        Create your first room
                    </button>
                </div>
            ): (
                rooms.slice(0, 5).map((room) => (
                    <DashboardRoom
                        key={room.id}
                        id={room.id}
                        name={room.name}
                        subject={room.subject}
                    />
                ))
            )}

            <Navbar />
        </main>
    )
}