import { SignIn } from "@clerk/nextjs";

export default function SignInPage(){return <main className="grid min-h-screen place-items-center bg-ink p-6"><SignIn routing="path" path="/sign-in" /></main>}
