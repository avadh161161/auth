'use client'
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";


export default function Home() {
    const {data: session, isPending: loading}= authClient.useSession()
    if(loading){
        return <div>Loading...</div>
    }
    return (
        <div className="my-6 px-4 max-w-md mx-auto">
            <div className="text-center space-y-6">
                {session == null ? (
                    <>
                       <h1>Welcome to Auth</h1>
                       <Button>
                            <Link href="/auth/login">Login</Link>
                       </Button>
                    </>
                ):(
                    <>
                    <h1>Hi {session.user.name}!</h1>
                    <div className="flex justify-end gap-4">
                        <Button className="cursor-pointer" size="lg" >
                            <Link href="/profile">Profile</Link>
                        </Button>
                        <Button className="cursor-pointer" size="lg" variant="destructive" onClick={()=>authClient.signOut()}>Logout</Button>
                    </div>
                    </>
                )} 
            </div>
        </div>
    )
}