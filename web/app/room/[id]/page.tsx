"use client"
import { Suspense, useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import type { Room as RoomType } from "@/types/room";

import ChangeTimerSettingsModal from "@/components/ChangeTimerSettingsModal";

export default function RoomPage() {
    return (
        <Suspense fallback={<p className="p-5">Loading room...</p>}>
            <Room />
        </Suspense>
    )
}

function Room() {
    const [roomDetails, setRoomDetails] = useState<RoomType | null>(null);
    const { id } = useParams<{ id: string }>();
    const [changeTimer, setChangeTimer] = useState(false);
    const [call, setCall] = useState(false);

    useEffect(() => {
        const getRoomDetails = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/rooms/getRoomDetails/${id}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        },
                    }
                );

                const data = await response.json();
                
                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch room details");
                }

                setRoomDetails(data.room);
            } catch(error){
                console.log(error);
            }
        }

        getRoomDetails();
    }, [id]);

    useEffect(() => {
        console.log(roomDetails);
    }, [roomDetails]);

    return (
        <main className="min-h-screen bg-[#EAF4FF]">
            {changeTimer && (
                <ChangeTimerSettingsModal setChangeTimer={setChangeTimer} />
            )}

            <div className="top-heading p-5 bg-white flex justify-between border border-b-[#D6EAFE]">
                <div className="flex gap-3">
                    <div className="w-[44px] h-[44px] rounded-full border border-[#A7D0F5] flex items-center justify-center">
                        <Image 
                            src="/back.png"
                            alt="Back"
                            width={18}
                            height={18}
                        />
                    </div>
                    <div>
                        <h1 className="room-name font-bold text-[17px] text-[#334155]">{roomDetails?.name}</h1>
                        <p className="room-subject text-[#64748B] text-[13px]">{roomDetails?.subject}</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <div className="w-[44px] h-[44px] rounded-full border border-[#A7D0F5] flex items-center justify-center">
                        <Image 
                            src="/add-user.png"
                            alt="Add user"
                            width={18}
                            height={18}
                        />
                    </div>
                    <div className="w-[44px] h-[44px] rounded-full bg-[#EAF4FF] border border-[#A7D0F5] flex items-center justify-center">
                        <Image 
                            src="/telephone.svg"
                            alt="Telephone"
                            width={18}
                            height={18}
                        />
                    </div>
                </div>
            </div>
            <div className="timer-section bg-white p-5">
                <div className="bg-gradient-to-br from-[#FFF0E5] to-[#EAF4FF] p-3 rounded-lg flex justify-between items-center">
                    <div>
                        <p className="text-[13px] font-[400] text-[#526075]">Shared timer</p>
                        <h1 className="text-[18px] font-bold text-[#334155]">Not started</h1>
                        <p className="text-[12px] font-[400] text-[#526075]">Focus {roomDetails?.focusTime} · Break {roomDetails?.breakTime}</p>
                        <p 
                            className="text-sm font-semibold text-[#2A6AA3]"
                            onClick={() => setChangeTimer(true)}
                        >
                            Change times
                        </p>
                    </div>
                    <button className="bg-[#6FADE0] rounded-lg font-bold p-3">
                        Start timer
                    </button>
                </div>
            </div>
            <div className="fixed bottom-0 left-0 p-3 bg-white w-full flex justify-between">
                <input 
                    type="text" 
                    className="border border-[#D6EAFE] w-[85%] h-12 p-3 rounded-lg"
                    placeholder="Message the room"
                />
                <button className="flex items-center justify-center w-[12%] rounded-lg bg-[#6FADE0]">
                    <Image 
                        src="/send.png"
                        alt="Send"
                        width={20}
                        height={20}
                    />
                </button>
            </div>

            {call && (
                <div className="call-options flex bg-white bottom-0 left-0">

                </div>
            )}
        </main>
    )
}