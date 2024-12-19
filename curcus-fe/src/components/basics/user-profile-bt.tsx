"use client"
import React from "react";
import {
  Button,
  ButtonGroup,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/react";

import { UserIcon } from "@/components/ui/user-icon";
import { ChevronDownIcon } from "@/components/ui/user-dropdwon-icon";
import { useRouter } from "next/navigation";
import AuthService from "@/dbUtils/userAPIs/authservice";

export default function UserProfile() {
  const router = useRouter();

  // Function to handle logout
  const handleLogout = () => {
    //Logic logout
    AuthService.logout();
    router.push('/'); // Redirect to login page after logout
  };

  const handleViewCourse = () => {
    router.push("#");
  }

  // Function to navigate to the profile page
  const handleViewProfile = () => {
    router.push("/profile");
  };
  const handleViewBookmarks = () => {
    router.push("/bookmarks");
  };

  const handleViewOrders = () => {
    router.push("/tracked-orders");
  };

  return (
    <div className="flex gap-4 items-center ">
      <ButtonGroup variant="flat">
        <Dropdown placement="bottom-end" >
          <DropdownTrigger>
            <Button isIconOnly>
              <UserIcon />
              <ChevronDownIcon />
            </Button>
          </DropdownTrigger>
          <DropdownMenu
            disallowEmptySelection
            aria-label="User options"
            className="max-w-[300px] bg-white"
          >
            <DropdownItem
              key="profile"
              onClick={handleViewProfile}
              className="hover:bg-gray-300 active:bg-gray-300 focus:outline-none focus:ring-gray-300"
            >
              Profile
            </DropdownItem>
            <DropdownItem
              key="Courses"
              onClick={handleViewCourse}
              className="hover:bg-gray-300 active:bg-gray-300 focus:outline-none focus:ring-gray-300"
            >
              Courses
            </DropdownItem>
            <DropdownItem
              key="PurchasedOrders"
              onClick={handleViewOrders}
              className="hover:bg-gray-300 active:bg-gray-300 focus:outline-none focus:ring-gray-300"
            >
              Purchased Orders
            </DropdownItem>
            <DropdownItem
              key="Bookmark"
              onClick={handleViewBookmarks}
              className="hover:bg-gray-300 active:bg-gray-300 focus:outline-none focus:ring-gray-300"
            >
              Bookmark
            </DropdownItem>
            <DropdownItem key="logout" onClick={handleLogout} className="hover:bg-gray-300 active:bg-gray-300 focus:outline-none focus:ring-gray-300">
              Logout
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </ButtonGroup>
    </div>
  );
}





