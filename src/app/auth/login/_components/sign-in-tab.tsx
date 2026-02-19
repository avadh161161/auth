"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import z from "zod"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"
import { useRouter } from "next/navigation"


const signInSchema = z.object({
  email: z.string().email().min(1),
  password: z.string().min(6),
})

type SignInForm = z.infer<typeof signInSchema>

export function SignInTab({

}: {
  
}) {
  const router = useRouter()
  const form = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const { isSubmitting, errors } = form.formState

  async function handleSignIn(data: SignInForm) {
    await authClient.signIn.email(
      { ...data, callbackURL: "/" },
      {
        onError: error => {
          
          toast.error(error.error.message || "Failed to sign in")
        },
        onSuccess: () => {
          router.push("/")
        },
      }
    )
  }

  return (
    <div className="space-y-4">
      <form className="space-y-4" onSubmit={form.handleSubmit(handleSignIn)}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="sign-in-email">Email</FieldLabel>
            <Input
              id="sign-in-email"
              type="email"
              autoComplete="email webauthn"
              aria-invalid={!!errors.email}
              {...form.register("email")}
            />
            {errors.email && (
              <FieldError>{errors.email.message}</FieldError>
            )}
          </Field>

          <Field>
            <div className="flex justify-between items-center">
              <FieldLabel htmlFor="sign-in-password">Password</FieldLabel>
              {/* <Button
                onClick={openForgotPassword}
                type="button"
                variant="link"
                size="sm"
                className="text-sm font-normal underline"
              >
                Forgot password?
              </Button> */}
            </div>
            <Input
              id="sign-in-password"
              type="password"
              autoComplete="current-password webauthn"
              aria-invalid={!!errors.password}
              {...form.register("password")}
            />
            {errors.password && (
              <FieldError>{errors.password.message}</FieldError>
            )}
          </Field>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            Sign In
          </Button>
        </FieldGroup>
      </form>
    </div>
  )
}