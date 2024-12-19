'use client'

import { getUserInfoByToken, updateUserEmail, updateUserPassword, updateUserProfile } from '@/dbUtils/userAPIs/profileService';
import { PhotoIcon, UserCircleIcon } from '@heroicons/react/24/solid'
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import FileViewer from './InstructorCertificates';
// import BlobFileHandler from './BlobFileHandler';
import CertificateUpload from './InstructorCertificates';

interface UserProfileProps {
    role: "Student" | "Instructor";
}

export const UserProfile: React.FC<UserProfileProps> = ({ role }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [isOpenUserInfo, setIsOpenUserInfo] = useState(false);
    const [isOpenPassword, setIsOpenPassword] = useState(false);
    const [email, setEmail] = useState<string>();
    const [password, setPassword] = useState<UpdatePassword>({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    })
    const [userInfo, setUserInfo] = useState<UserProfile>({
        email: '',
        fullName: '',
        phone: '',
        birthday: '',
        streetAddress: '',
        cardName: '',
        cardNumber: '',
        cardProvider: '',
        taxNumber: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUserInfo(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    const handleSubmitChange = async (e: React.FormEvent) => {
        try {
            e.preventDefault();

            const formData = new FormData();
            // formData.append('email', userInfo.email);
            formData.append('FullName', userInfo.fullName);
            formData.append('PhoneNumber', userInfo.phone);
            formData.append('Birthday', userInfo.birthday);
            formData.append('Address', userInfo.streetAddress);
            formData.append('CardName', userInfo.cardName);
            formData.append('CardNumber', userInfo.cardNumber);
            formData.append('CardProvider', userInfo.cardProvider);
            formData.append('TaxNumber', userInfo.taxNumber);

            setIsLoading(true);
            const response = await updateUserProfile(formData);
            setIsLoading(false);

            switch (response.status) {
                case 200:
                    fetchUserInfo();
                    setIsOpenUserInfo(false);
                    toast.success(response.data);
                    break;
                case 401:
                    toast.error("Please login to access this function");
                    break;
                case 500:
                    toast.error(response.data);
                    break;
                default:
                    toast.error("An unexpected error occurred");
            }
        } catch (error) {
            console.log(error)
            setIsLoading(false);
        }
    }

    const handleInputChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPassword(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    const handleSubmitChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password.newPassword !== password.confirmPassword) {
            toast.error("Password do not match. Please input again");
            return;
        }

        setIsLoading(true);
        const response = await updateUserPassword(password);
        setIsLoading(false);

        switch (response.status) {
            case 200:
                toast.success(response.data);
                setIsOpenPassword(false);
                setPassword({
                    oldPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                });
                break;
            case 401:
                toast.error("Please login to access this function");
                break;
            case 400:
                toast.error(response.data.errors?.NewPassword
                    || response.data.errors?.OldPassword
                    || response.data.detail);
                break;
            case 500:
                toast.error(response.data);
                break;
            default:
                toast.error("An unexpected error occurred");
        }
    }

    const handleSubmitChangeEmail = async (e: React.FormEvent) => {
        e.preventDefault();

        setIsLoading(true);
        let emailrequest =
        {
            "newEmail": email,
            "confirmEmail": email
        }

        const response = await updateUserEmail(emailrequest);
        setIsLoading(false);

        switch (response.status) {
            case 200:
                toast.success(response.data);
                setIsOpenPassword(false);
                setPassword({
                    oldPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                });
                break;
            case 401:
                toast.error("Please login to access this function");
                break;
            case 404:
                toast.error("Please login to access this function");
                break;
            case 400:
                toast.error(response.data.errors?.NewEmail
                    || response.data.detail
                );
                break;
            case 500:
                toast.error(response.data);
                break;
            default:
                toast.error("An unexpected error occurred");
        }
    }

    const fetchUserInfo = async () => {
        const response = await getUserInfoByToken();
        if (response?.data) {
            setUserInfo({
                email: response.data.email || '',
                fullName: response.data.fullName || '',
                phone: response.data.phoneNumber || '',
                birthday: response.data.birthday || '',
                streetAddress: response.data.address || '',
                cardName: response.data.cardName || '',
                cardNumber: response.data.cardNumber || '',
                cardProvider: response.data.cardProvider || '',
                taxNumber: response.data.taxNumber || '',
            });
        }
    }

    useEffect(() => {

        fetchUserInfo();
    }, [])

    return (
        <>
            <div className='flex justify-center px-8 py-4 '>
                <form className='w-3/4'>
                    <div className="space-y-12">
                        <div className="border-b border-gray-900/10 pb-12">
                            <h2 className="text-base/7 font-semibold text-gray-900">Personal Information</h2>
                            <p className="mt-1 text-sm/6 text-gray-600">Update your information here.</p>

                            <div className="flex gap-4">
                                <Dialog open={isOpenUserInfo} onOpenChange={setIsOpenUserInfo}>
                                    <DialogTrigger asChild>
                                        <Button>Edit Profile</Button>
                                    </DialogTrigger>
                                    <DialogContent className="max-h-[90vh] overflow-y-auto">
                                        <DialogHeader>
                                            <DialogTitle>Edit profile</DialogTitle>
                                            <DialogDescription>
                                                Make changes to your profile here. Click save when you're done.
                                            </DialogDescription>
                                        </DialogHeader>
                                        {Object.keys(userInfo)
                                            .filter(field => field !== 'email')
                                            .map((field) => (
                                                <div key={field} className="grid grid-cols-4 items-center gap-4">
                                                    <Label htmlFor={field} className="text-left">
                                                        {field.charAt(0).toUpperCase() + field.slice(1)}
                                                    </Label>
                                                    <Input
                                                        id={field}
                                                        name={field}
                                                        type={field === 'birthday' ? 'date' : 'text'}
                                                        value={userInfo[field as keyof UserProfile]}
                                                        onChange={handleInputChange}
                                                        className="col-span-3"
                                                    />
                                                </div>
                                            ))}
                                        <DialogFooter>
                                            <Button type="submit" onClick={handleSubmitChange}>{!isLoading ? 'Save changes' : <svg aria-hidden="true" className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                                            </svg>}</Button>

                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>

                                <Dialog open={isOpenPassword} onOpenChange={setIsOpenPassword}>
                                    <DialogTrigger asChild>
                                        <Button>Change Password</Button>
                                    </DialogTrigger>
                                    <DialogContent className="">
                                        <DialogHeader>
                                            <DialogTitle>Change Password</DialogTitle>
                                            <DialogDescription>
                                                Click save when you're done.
                                            </DialogDescription>
                                        </DialogHeader>
                                        {Object.keys(password)
                                            .map((field) => (
                                                <div key={field} className="grid grid-cols-4 items-center gap-4">
                                                    <Label htmlFor={field} className="text-left">
                                                        {field.charAt(0).toUpperCase() + field.slice(1)}
                                                    </Label>
                                                    <Input
                                                        id={field}
                                                        name={field}
                                                        type={'password'}
                                                        value={password[field as keyof UpdatePassword]}
                                                        onChange={handleInputChangePassword}
                                                        className="col-span-3"
                                                    />
                                                </div>
                                            ))}
                                        <DialogFooter>
                                            <Button type="submit" onClick={handleSubmitChangePassword}>{!isLoading ? 'Save changes' : <svg aria-hidden="true" className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                                            </svg>}</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>

                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button>Change Email</Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-[425px]">
                                        <DialogHeader>
                                            <DialogTitle>Change Email</DialogTitle>
                                            <DialogDescription>
                                                Click save when you're done.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="grid gap-4 py-4">
                                            <div className="grid grid-cols-4 items-center gap-4">
                                                <Label htmlFor="email" className="text-right">
                                                    New Email
                                                </Label>
                                                <Input
                                                    id="newemail"
                                                    defaultValue="user@example.com"
                                                    className="col-span-3"
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setEmail(e.target.value) }}
                                                />
                                            </div>
                                        </div>
                                        <DialogFooter>
                                            <Button type="submit" onClick={handleSubmitChangeEmail}>{!isLoading ? 'Save changes' : <svg aria-hidden="true" className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                                            </svg>}</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </div>

                            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                                <div className="sm:col-span-3">
                                    <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                                        Email address
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            value={userInfo.email}
                                            onChange={handleInputChange}
                                            readOnly
                                            className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 bg-gray-100 cursor-default shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="fullName" className="block text-sm/6 font-medium text-gray-900">
                                        Full name
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="fullName"
                                            name="fullName"
                                            type="text"
                                            autoComplete="name"
                                            value={userInfo.fullName}
                                            onChange={handleInputChange}
                                            readOnly
                                            className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 bg-gray-100 cursor-default shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                                        />
                                    </div>
                                </div>



                                <div className="sm:col-span-3">
                                    <label htmlFor="phone" className="block text-sm/6 font-medium text-gray-900">
                                        Phone Number
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            autoComplete="tel"
                                            value={userInfo.phone}
                                            onChange={handleInputChange}
                                            readOnly
                                            className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 bg-gray-100 cursor-default shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="birthday" className="block text-sm/6 font-medium text-gray-900">
                                        Birthday
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="birthday"
                                            name="birthday"
                                            type="date"
                                            autoComplete="bday"
                                            value={userInfo.birthday}
                                            onChange={handleInputChange}
                                            readOnly
                                            className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 bg-gray-100 cursor-default shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                                        />
                                    </div>
                                </div>

                                <div className="col-span-full">
                                    <label htmlFor="streetAddress" className="block text-sm/6 font-medium text-gray-900">
                                        Address
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="streetAddress"
                                            name="streetAddress"
                                            type="text"
                                            autoComplete="street-address"
                                            value={userInfo.streetAddress}
                                            onChange={handleInputChange}
                                            readOnly
                                            className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 bg-gray-100 cursor-default shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3 sm:col-start-1">
                                    <label htmlFor="cardName" className="block text-sm/6 font-medium text-gray-900">
                                        Card Name
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="cardName"
                                            name="cardName"
                                            type="text"
                                            autoComplete="cc-name"
                                            value={userInfo.cardName}
                                            onChange={handleInputChange}
                                            readOnly
                                            className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 bg-gray-100 cursor-default shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="cardNumber" className="block text-sm/6 font-medium text-gray-900">
                                        Card Number
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="cardNumber"
                                            name="cardNumber"
                                            type="text"
                                            autoComplete="cc-name"
                                            value={userInfo.cardNumber}
                                            onChange={handleInputChange}
                                            readOnly
                                            className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 bg-gray-100 cursor-default shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="cardProvider" className="block text-sm/6 font-medium text-gray-900">
                                        Card Provider
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="cardProvider"
                                            name="cardProvider"
                                            type="text"
                                            autoComplete="cc-name"
                                            value={userInfo.cardProvider}
                                            onChange={handleInputChange}
                                            readOnly
                                            className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 bg-gray-100 cursor-default shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-3">
                                    <label htmlFor="tax-number" className="block text-sm/6 font-medium text-gray-900">
                                        Tax Number
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="taxNumber"
                                            name="taxNumber"
                                            type="text"
                                            autoComplete="cc-name"
                                            value={userInfo.taxNumber}
                                            onChange={handleInputChange}
                                            readOnly
                                            className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 bg-gray-100 cursor-default shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            {role === "Instructor" &&
                <div className="flex justify-center px-8 py-4 ">
                    <div className="w-3/4 border-b border-gray-900/10 pb-12">
                        <CertificateUpload />
                    </div>
                </div>
            }
        </>
    );
};