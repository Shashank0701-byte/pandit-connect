"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Eye, EyeOff, IndianRupee } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const [userType, setUserType] = useState("no");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would handle form submission here.
    // For now, we'll just redirect to the login page.
    router.push('/login');
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-14rem)] py-12">
        <Card className="mx-auto max-w-sm">
        <CardHeader>
            <CardTitle className="text-2xl font-headline">Sign Up</CardTitle>
            <CardDescription>
            Enter your information to create an account
            </CardDescription>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit}>
                <div className="grid gap-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                        <Label htmlFor="first-name">First name</Label>
                        <Input id="first-name" placeholder="Max" required />
                        </div>
                        <div className="grid gap-2">
                        <Label htmlFor="last-name">Last name</Label>
                        <Input id="last-name" placeholder="Robinson" required />
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                         <div className="relative">
                            <Input id="password" type={showPassword ? "text" : "password"} required />
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                            </button>
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <Label>Are you a Pandit?</Label>
                        <RadioGroup value={userType} onValueChange={setUserType} className="flex space-x-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="yes" id="r-yes" />
                                <Label htmlFor="r-yes">Yes</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="no" id="r-no" />
                                <Label htmlFor="r-no">No</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    
                    {userType === "yes" && (
                        <Alert className="border-primary/50 bg-secondary/80">
                            <IndianRupee className="h-5 w-5 text-primary" />
                            <AlertTitle className="font-headline text-base">One-Time Registration Fee</AlertTitle>
                            <AlertDescription>
                               To ensure profile authenticity, a non-refundable fee of ₹500 is required for pandit verification and listing.
                            </AlertDescription>
                        </Alert>
                    )}

                    <Button type="submit" className="w-full">
                        {userType === 'yes' ? 'Proceed to Payment' : 'Create an account'}
                    </Button>
                    <Button variant="outline" className="w-full" type="button">
                        Sign up with Google
                    </Button>
                </div>
            </form>
            <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
                Log in
            </Link>
            </div>
        </CardContent>
        </Card>
    </div>
  )
}
