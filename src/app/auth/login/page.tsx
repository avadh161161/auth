'use client'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import React, { useEffect } from 'react'
import { SignInTab } from './_components/sign-in-tab'
import { SignUpTab } from './_components/sign-up-tab'
import { Separator } from '@/components/ui/separator'
import { SocialAuthButtons } from './_components/social-auth-buttons'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

const Login = () => {
    const router = useRouter()
    useEffect(() => {
        authClient.getSession().then(session => {
            if(session.data != null){
                router.push('/')
            }
        })
    }, [router])
    
  return (
    <Tabs defaultValue="sign-in" className='max-auto w-full my-6 px-4'>
        <TabsList>
            <TabsTrigger value="sign-in">Sign In</TabsTrigger>
            <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
        </TabsList>
        
            <TabsContent value="sign-in">
                <Card>
                <CardHeader>
                    <CardTitle>Sign In</CardTitle>
                </CardHeader>
                <CardContent>
                    <SignInTab />
                </CardContent>
                <Separator/>
                <CardFooter className='grid grid-cols-2 gap-3'>
                    <SocialAuthButtons/>
                </CardFooter>
                </Card>
            </TabsContent>
            <TabsContent value="sign-up">
                <Card>
                <CardHeader>
                    <CardTitle>Sign Up</CardTitle>
                </CardHeader>
                <CardContent>
                   <SignUpTab />
                </CardContent>
                <Separator/>
                <CardFooter className='grid grid-cols-2 gap-3'>
                    <SocialAuthButtons/>
                </CardFooter>
                </Card>
            </TabsContent>
        
    </Tabs>
  )
}

export default Login