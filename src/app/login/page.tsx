"use client";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const LoginPage = () => {
    const { status } = useSession();

    const router = useRouter();

    if (status === "loading") {
        return <div>Loading...</div>;
    }

    if (status === "authenticated") {
        router.push("/")
    }

    return (
        <div className='h-full flex items-center justify-center'>
            <button
                className='cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-150 px-4 py-2 rounded-md bg-blue-600'
                onClick={() => signIn("google")}>
                Sign in with Google
            </button>
        </div>
    );
};

export default LoginPage;
