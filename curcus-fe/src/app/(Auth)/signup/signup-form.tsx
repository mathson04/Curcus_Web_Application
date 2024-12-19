"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import Link from "next/link";
import AuthService from "@/dbUtils/userAPIs/authservice";
import { format } from "date-fns";

export function SignUpForm() {
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [birthday, setBirthday] = useState<string | null>(null);
  const [isInstructor, setIsInstructor] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [checkboxError, setCheckboxError] = useState<string | null>(null);

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const checkbox = document.getElementById(
      "confirmPolicy"
    ) as HTMLInputElement;
    if (!checkbox.checked) {
      setCheckboxError(
        "Please accept our terms and conditions before signing up."
      );
      setTimeout(() => setCheckboxError(null), 2000);
      return;
    }

    if (password.includes(" ")) {
      setError("Password cannot contain spaces.");
      return;
    }

    const trimmedFullName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedAddress = address.trim();
    const trimmedPhoneNumber = phoneNumber.trim();
    const trimmedPassword = password.trim();
    const trimmedConfirmPassword = confirmPassword.trim();

    if (!trimmedFullName) {
      setError("Please enter your full name.");
      setTimeout(() => setError(null), 1000);
      return;
    }

    if (!trimmedEmail) {
      setError("Please enter your email.");
      setTimeout(() => setError(null), 1000);
      return;
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmedEmail)
    ) {
      setError("Email is not valid.");
      setTimeout(() => setError(null), 1000);
      return;
    }

    if (!trimmedAddress) {
      setError("Please enter an address.");
      setTimeout(() => setError(null), 1000);
      return;
    }

    if (!trimmedPhoneNumber) {
      setError("Please enter your phone number.");
      setTimeout(() => setError(null), 1000);
      return;
    }

    if (!birthday) {
      setError("Please select your birthday.");
      setTimeout(() => setError(null), 1000);
      return;
    }

    if (!trimmedPassword) {
      setError("Please enter a password.");
      setTimeout(() => setError(null), 1000);
      return;
    } else if (trimmedPassword.length < 5) {
      setError("Password must have at least 5 characters.");
      setTimeout(() => setError(null), 1000);
      return;
    }

    if (trimmedConfirmPassword !== trimmedPassword) {
      setError("Passwords don't match.");
      setTimeout(() => setError(null), 1000);
      return;
    }

    const userData = {
      fullName: trimmedFullName,
      email: trimmedEmail,
      address: trimmedAddress,
      phoneNumber: trimmedPhoneNumber,
      password: trimmedPassword,
      birthday: format(birthday.toString(), "yyyy-MM-dd"),
      isInstructor,
    };

    try {
      const response = await AuthService.registerCustomer(userData);
      if (response.error) {
        setError(response.error);
        setTimeout(() => setError(null), 2000);
        return;
      }
      setSuccess("Sign-up successful, please check your email");
    } catch (error) {
      setError("Registration failed. Please try again.");
      setTimeout(() => setError(null), 2000);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto rounded-none md:rounded-2xl p-4 md:p-8 shadow-input bg-white dark:bg-black">
      <h1 className="font-bold text-xl text-neutral-800 dark:text-neutral-200">
        Welcome to Curcus
      </h1>
      <form className="my-8" onSubmit={handleSignUp}>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="fullname">Fullname</Label>
          <Input
            id="fullname"
            placeholder="Fullname..."
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            placeholder="Address..."
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="phoneNumber">Phone Number</Label>
          <Input
            id="phoneNumber"
            placeholder="Phone Number..."
            type="text"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            placeholder="projectmayhem@fc.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="birthday">Birthday</Label>
          <Input
            type="date"
            id="birthday"
            value={birthday ?? ""}
            onChange={(e) => setBirthday(e.target.value)}
            className="input"
          />
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="Password">Password</Label>
          <Input
            id="Password"
            placeholder="••••••••"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="ConfirmPassword">Confirm Password</Label>
          <Input
            id="ConfirmPassword"
            placeholder="••••••••"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </LabelInputContainer>
        <div className="flex items-center space-x-2 my-2">
          <input
            className=""
            id="isInstructor"
            type="checkbox"
            checked={isInstructor}
            onChange={(e) => setIsInstructor(e.target.checked)}
          />
          <Label htmlFor="isInstructor">Sign me as a instructor</Label>
        </div>
        <div className="flex items-center space-x-2 my-2">
          <input className="" id="confirmPolicy" type="checkbox" />
          <Label htmlFor="confirmPolicy">Accept Terms and Policy</Label>
        </div>
        <Link
          target="_blank"
          className="text-neutral-700 dark:text-neutral-300 text-sm"
          href="/term"
        >
          Click here to view
        </Link><br />
        <Link
          className="text-sm text-stone-500 no-underline hover:underline"
          href="/resend-email"
        >
          Your email verification link expired?
        </Link>
        {checkboxError && (
          <div className="mb-4 p-3 text-red-600 bg-red-100 rounded border border-red-500">
            {checkboxError}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 text-green-600 bg-green-100 rounded border border-green-500">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 text-red-600 bg-red-100 rounded border border-red-500">
            {error}
          </div>
        )}
        <button
          className="bg-gradient-to-br mt-2 relative group/btn from-black dark:from-zinc-900 dark:to-zinc-900 to-neutral-600 block dark:bg-zinc-800 w-full text-white rounded-md h-10 font-medium shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:shadow-[0px_1px_0px_0px_var(--zinc-800)_inset,0px_-1px_0px_0px_var(--zinc-800)_inset]"
          type="submit"
        >
          Sign Up &rarr;
          <BottomGradient />
        </button>
      </form>
      <div className="bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent my-8 h-[1px] w-full" />

      <div className="flex flex-col space-y-4">
        <span className="text-neutral-700 dark:text-neutral-300 text-sm">
          Have an account?
        </span>
        <button
          className=" relative group/btn flex space-x-2 items-center justify-center px-4 w-full text-black rounded-md h-10 font-medium shadow-input bg-gray-50 dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_var(--neutral-800)]"
          type="submit"
        >
          <Link
            href="/login"
            className="text-neutral-700 dark:text-neutral-300 text-sm"
          >
            Login
          </Link>
          <BottomGradient />
        </button>
      </div>
    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
      <span className="group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};