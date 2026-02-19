import React, { ReactNode, Suspense } from 'react'
import { auth } from '@/lib/auth'
import {redirect} from 'next/navigation'
import { headers } from 'next/headers'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, User, Shield, Key, LinkIcon, Trash2, Loader2Icon } from 'lucide-react'
import Image from 'next/image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import Profileinfo from './_components/profileinfo'
import { SessionManagement } from './_components/session-management'
import { AccountLinking } from './_components/account-linking'

const Profile = async () => {
    const session = await auth.api.getSession({headers: await headers()})
    if(session == null){
        redirect('/auth/login')
    }
  return (
    <div className='max-w-4xl mx-auto my-6 px-4'>
        <div className='mb-10'>
            <Link href='/'>
                <Button variant='ghost'>
                    <ArrowLeft className='mr-2 h-4 w-4' />
                    Back to home
                </Button>
            </Link>
            <div className='flex items-center space-x-4'>
                <div className='size-16 bg-muted rounded-full flex items-center justify-center overflow-hidden'>
                    {session.user.image ? (<Image
                     width={64}
                     height={64}
                     src={session.user.image}
                     alt='user avater'
                     className='object-cover' />) : (
                        <User className='size-8 text-muted-foreground' />
                     )}
                </div>
                <div className='flex-1'>
                     <div className='flex items-center gap-1 justify-between'>
                       <h1 className='text-3xl font-bold'>
                        {session.user.name || 'User Profile'}
                       </h1>
                     </div>
                     <p className='text-muted-foreground'>{session.user.email}</p>
                </div>
            </div>

        </div>
        <Tabs defaultValue="profile" className="space-y-2">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">
            <User />
            <span className="max-sm:hidden">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield />
            <span className="max-sm:hidden">Security</span>
          </TabsTrigger>
          <TabsTrigger value="sessions">
            <Key />
            <span className="max-sm:hidden">Sessions</span>
          </TabsTrigger>
          <TabsTrigger value="accounts">
            <LinkIcon />
            <span className="max-sm:hidden">Accounts</span>
          </TabsTrigger>
          <TabsTrigger value="danger">
            <Trash2 />
            <span className="max-sm:hidden">Danger</span>
          </TabsTrigger>
        </TabsList>
       

        <TabsContent value="profile">
            <Card>
               <CardContent>
                <Profileinfo user={session.user}/>
               </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="sessions">
          <LoadingSuspense>
            <SessionsTab currentSessionToken={session.session.token} />
          </LoadingSuspense>
        </TabsContent>

        <TabsContent value="accounts">
          <LoadingSuspense>
            <LinkedAccountsTab />
          </LoadingSuspense>
        </TabsContent>

        </Tabs>
    </div>
  )
}

async function LinkedAccountsTab() {
    const accounts = await auth.api.listUserAccounts({ headers: await headers() })
    const nonCredentialAccounts = accounts.filter(
      a => a.providerId !== "credential"
    )
  
    return (
      <Card>
        <CardContent>
          <AccountLinking currentAccounts={nonCredentialAccounts} />
        </CardContent>
      </Card>
    )
  }

async function SessionsTab({
    currentSessionToken,
  }: {
    currentSessionToken: string
  }) {
    const sessions = await auth.api.listSessions({ headers: await headers() })
  
    return (
      <Card>
        <CardContent>
          <SessionManagement
            sessions={sessions}
            currentSessionToken={currentSessionToken}
          />
        </CardContent>
      </Card>
    )
  }

function LoadingSuspense({ children }: { children: ReactNode }) {
    return (
      <Suspense fallback={<Loader2Icon className="size-20 animate-spin" />}>
        {children}
      </Suspense>
    )
  }

export default Profile