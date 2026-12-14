
import Image from "next/image";

export default function Login() {
    return (
        <main className="min-h-screen bg-white md:bg-[#EAF4FF] py-12 px-6 md:py-24 md:px-12 md:flex md:items-center md:justify-center">
            <div className="flex flex-col items-center">
                <h1>WELCOME TO STUDYCRIB</h1>
                <h2>Study together, share ideas, or just hang out. Your space to learn starts here!</h2>
            </div>
            <div className="buttons">
                <button>Register</button>
                <button>Login</button>
            </div>
        </main>
    );
}
