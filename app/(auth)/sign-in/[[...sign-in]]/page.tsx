import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6]">
      <SignIn
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "bg-white shadow-sm border border-[#E5E1DA]",
            headerTitle: "text-[#3E3E3E]",
            headerSubtitle: "text-[#8B7355]",
            socialButtonsBlockButton: "border-[#E5E1DA] text-[#3E3E3E] hover:bg-[#FAF9F6]",
            formButtonPrimary: "bg-[#8B7355] hover:bg-[#6d5a42] text-white",
            formFieldInput: "border-[#E5E1DA] focus:border-[#8B7355]",
            footerActionLink: "text-[#8B7355] hover:text-[#6d5a42]",
          },
        }}
      />
    </div>
  )
}
