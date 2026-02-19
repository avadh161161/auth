"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import z from "zod"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

const signUpSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  favoriteNumber: z.number().int("Must be a whole number"),
})

type SignUpForm = z.infer<typeof signUpSchema>

export function SignUpTab() {
    const router = useRouter()
  const form = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  const { isSubmitting, errors } = form.formState

  async function handleSignUp(data: SignUpForm) {
    const res = await authClient.signUp.email(
      { ...data, callbackURL: "/" },
      {
        onError: error => {
          toast.error(error.error.message || "Failed to sign up")
        },
        onSuccess: () => {
          router.push("/")
        },
      }
    )

    // if (res.error == null && !res.data.user.emailVerified) {
    //   openEmailVerificationTab(data.email)
    // }
  }

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(handleSignUp)}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="sign-up-name">Name</FieldLabel>
          <Input
            id="sign-up-name"
            aria-invalid={!!errors.name}
            {...form.register("name")}
          />
          {errors.name && (
            <FieldError>{errors.name.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="sign-up-email">Email</FieldLabel>
          <Input
            id="sign-up-email"
            type="email"
            aria-invalid={!!errors.email}
            {...form.register("email")}
          />
          {errors.email && (
            <FieldError>{errors.email.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="sign-up-password">Password</FieldLabel>
          <Input
            type="password"
            id="sign-up-password"
            aria-invalid={!!errors.password}
            {...form.register("password")}
          />
          {errors.password && (
            <FieldError>{errors.password.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="sign-up-favorite-number">Favorite Number</FieldLabel>
          <Input
            type="number"
            id="sign-up-favorite-number"
            aria-invalid={!!errors.favoriteNumber}
            {...form.register("favoriteNumber", { valueAsNumber: true })}
          />
          {errors.favoriteNumber && (
            <FieldError>{errors.favoriteNumber.message}</FieldError>
          )}
        </Field>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          Sign Up
        </Button>
      </FieldGroup>
    </form>
  )
}