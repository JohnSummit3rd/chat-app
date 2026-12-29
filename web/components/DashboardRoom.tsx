import Link from "next/link";

interface Props {
    id: string;
    name: string;
    subject: string;
}

export default function DashboardRoom({ id, name, subject }: Props) {
    const logoName = name.slice(0, 2);

    return (
        <div className="w-full rounded-lg bg-white flex justify-between p-3 mb-3">
            <div className="flex gap-3 items-center">
                <div className="w-[44px] h-[44px] text-[#2A6AA3] bg-[#EAF4FF] font-bold flex items-center justify-center rounded-xl">
                    {logoName}
                </div>
                <div>
                    <h1 className="font-semibold leading-tight text-[15px] truncate">{name}</h1>
                    <p className="text-[13px] text-[#64748B] leading-tight">{subject}</p>
                </div>
            </div>
            <Link
                href={`/room/${id}`}
                className="text-[#2A6AA3] font-bold bg-[#EAF4FF] py-2 px-6 rounded-xl flex items-center justify-center border"
            >
                Join
            </Link>
        </div>
    )
}