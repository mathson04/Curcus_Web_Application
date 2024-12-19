import React, { useState, useCallback, useEffect } from "react";
import debounce from "lodash.debounce";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";
import CartLogo from "../../../public/InCartLogo.svg";
import { CartItem, createOrder, getLatestVat } from "@/dbUtils/userAPIs/cartService";

export function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [errorMessages, setErrorMessages] = useState<{ [key: number]: string }>({});
  const [showEmptyMessage, setShowEmptyMessage] = useState(false);
  const [latestVat, setLatestVat] = useState<number>();

  // Fetch cart data from sessionStorage when the component is mounted
  const fetchCartData = useCallback(() => {
    try {
      const storedItems = sessionStorage.getItem("cartItems");
      const items: CartItem[] = storedItems ? JSON.parse(storedItems) : [];
      setCartItems(items);
      setShowEmptyMessage(items.length === 0);
    } catch (error) {
      console.error("Failed to load cart items from sessionStorage:", error);
    }
  }, []);

  const truncateText = useCallback((text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}...`;
  }, []);

  const handleRemoveItem = useCallback(
    debounce((courseId: number) => {
      try {
        const updatedItems = cartItems.filter((item) => item.courseId !== courseId);
        setCartItems(updatedItems);
        sessionStorage.setItem("cartItems", JSON.stringify(updatedItems));
        setErrorMessages((prevMessages) => {
          const newMessages = { ...prevMessages };
          delete newMessages[courseId];
          return newMessages;
        });
      } catch (error) {
        setErrorMessages((prevMessages) => ({
          ...prevMessages,
          [courseId]: "Failed to remove item from cart.",
        }));
      }
    }, 200),
    [cartItems]
  );

  const getTotalAmount = () => {
    return cartItems
      .reduce((total, item) => total + item.coursePrice * (1 + item.percent), 0)
      .toFixed(2);
  };

  const fetchLatestVat = async () => {
    try{
      const response = await getLatestVat();
      setLatestVat(response);
    }catch(error) {
      console.log(error);
    }
  };

  const handleConfirmOrder = async () => {
    try {
      const newOrderId = await createOrder();
      console.log("Order created with ID:", newOrderId);
  
      // Clear cart items from sessionStorage
      sessionStorage.removeItem("cartItems");
  
      // Clear cart items in state and hide the empty message
      setCartItems([]);
      setShowEmptyMessage(true);

      alert("Order confirmed successfully!");
    } catch (error) {
      console.error("Failed to confirm order:", error);
      alert("There was an issue confirming your order. Please try again.");
    }
  };
  

  // Fetch data when the sheet is opened
  useEffect(() => {
    fetchLatestVat();
    fetchCartData();
  }, [fetchCartData]);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" className="rounded-3xl" onClick={fetchCartData}>
          <svg className="flex-1 w-8 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42C7.28,15 7.17,14.89 7.17,14.75L7.2,14.65L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.59C21,5.39 21.06,5.2 21.06,5A1,1 0 0,0 20.06,4H5.21L4.27,2H1Z" />
          </svg>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:w-[90vw] md:w-[70vw] lg:w-[50vw] xl:w-[40vw]"
        style={{ maxWidth: "90vw" }}
      >
        <SheetHeader>
          <SheetTitle>
            <Image
              className="inline-block pb-3 w-auto h-auto"
              loading="lazy"
              src={CartLogo}
              width={30}
              height={30}
              alt="In cart Logo"
            />
            <p className="inline-block text-2xl font-semibold ml-16">Cart</p>
          </SheetTitle>
        </SheetHeader>
        <div className="flex flex-col items-between">
          {cartItems.length === 0 && showEmptyMessage ? (
            <p className="text-xl text-center font-medium text-neutral-600">
              Your cart is currently empty. -_-
            </p>
          ) : (
            <ScrollArea className="h-[60vh] md:h-[70vh]">
              <ul className="divide-y divide-gray-200 w-full">
                {cartItems.map((item) => (
                  <li
                    key={item.courseId}
                    className="py-4 flex items-center flex-wrap md:flex-nowrap"
                  >
                    <Image
                      loading="lazy"
                      src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=focalpoint&fp-y=.8&w=2830&h=1500&q=80&blend=111827&sat=-100&exp=15&blend-mode=multiply"
                      alt={item.courseName}
                      width={500}
                      height={300}
                      sizes="100vw"
                      style={{
                        width: "20%",
                        height: "auto",
                      }}
                    />
                    <div className="ml-4 flex-grow">
                      <p className="text-lg font-medium text-gray-900">
                        Name: {item.courseName}
                      </p>
                      <p className="text-sm text-gray-900">
                        Price: {item.coursePrice} VND
                      </p>
                      <p className="text-sm text-gray-900">
                        Summary: {truncateText(item.summary, 20)}
                      </p>
                      <p className="text-sm text-gray-900">
                        Content: {truncateText(item.content, 20)}
                      </p>
                      <p className="text-sm text-gray-900">
                        Discount: {item.percent * 100} %
                      </p>
                    </div>
                    <button
                      className="text-sm text-red-600 mt-4 mr-6 md:mt-0 md:ml-6"
                      onClick={() => handleRemoveItem(item.courseId)}
                    >
                      Delete
                    </button>
                    {errorMessages[item.courseId] && (
                      <p className="text-red-500 text-sm mt-2">
                        {errorMessages[item.courseId]}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </ScrollArea>
          )}
          <SheetFooter>
            {cartItems.length > 0 && (
              <div className="mt-4 w-full flex flex-col items-center">
                <p className="text-md font-semibold text-center">
                  VAT: {latestVat} %
                </p>
                <p className="text-md font-semibold text-center">
                  Total Price: {getTotalAmount()} VND
                </p>
                <SheetClose asChild className="mt-4">
                  <button
                    className="bg-black text-white px-10 py-3 rounded-full hover:bg-gray-800"
                    onClick={handleConfirmOrder}
                  >
                    Confirm Order
                  </button>
                </SheetClose>
              </div>
            )}
          </SheetFooter>
        </div>
      </SheetContent>
    </Sheet>
  );
}
