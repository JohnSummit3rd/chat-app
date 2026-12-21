import { HomeIcon, RoomsIcon, StatsIcon, ProfileIcon } from "./Icons"

export default function Navbar() {
    return (
        <div className="bg-white fixed bottom-0 left-0 px-10 py-6 w-full flex justify-between">
            <div className="flex flex-col items-center text-[#2A6AA3] font-semibold">
                <HomeIcon />
                <p>Home</p>
            </div>
            <div className="flex flex-col items-center text-[#64748B] font-medium">
                <RoomsIcon />
                <p>Rooms</p>
            </div>
            <div className="flex flex-col items-center text-[#64748B] font-medium">
                <StatsIcon />
                <p>Stats</p>
            </div>
            <div className="flex flex-col items-center text-[#64748B] font-medium">
                <ProfileIcon />
                <p>Profile</p>
            </div>
        </div>
    )
}