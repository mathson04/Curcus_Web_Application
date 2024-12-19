import React from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
} from "@nextui-org/react";
import Link from "next/link";
import { Order } from "@/dbUtils/userAPIs/orderService";
import { ScrollArea } from "@/components/ui/scroll-area";

interface OrderCardsProps {
  orderData: Order[];
}

const OrderCards: React.FC<OrderCardsProps> = ({ orderData }) => {
  if (!orderData) {
    return <div>Loading...</div>;
  }

  return (
    <ScrollArea className="max-h-[550px] lg:max-h-[620px] overflow-y-auto">
      <div className="flex flex-wrap justify-center gap-4">
        {orderData.map((order) => (
          <Card
            key={order.orderId}
            className="w-full bg-white rounded-lg shadow-md"
          >
            <CardHeader className="flex gap-3">
              <div className="flex flex-col">
                <p className="text-md font-semibold">
                  Order ID: {order.orderId}
                </p>
                <p className="text-sm text-default-500">
                  Full Name: {order.fullName}
                </p>
              </div>
            </CardHeader>
            <Divider />
            <CardBody>
                <p className="text-lg font-semibold">Courses:</p>
                {order.courseNames.$values.length > 0 ? (
                  <ul className="list-decimal list-inside">
                    {order.courseNames.$values.map((course, index) => (
                      <li key={index} className="text-sm text-default-500">
                        {course}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-default-500">No courses listed</p>
                )}
              <p className="text-lg font-semibold">
                Status: {order.orderStatus}
              </p>
              <p className="text-lg font-semibold">
                Total Price: {order.totalPrice} VND
              </p>
            </CardBody>
            <Divider />
            <CardFooter>
              <Link
                href={`/tracked-orders/${order.orderId}`}
                className="bg-gray-800 hover:bg-black text-white font-bold py-2 px-4 rounded"
              >
                View Details
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </ScrollArea>
  );
};

export default OrderCards;
