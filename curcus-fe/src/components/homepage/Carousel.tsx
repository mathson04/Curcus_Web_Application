// pages/Carousel.js
// import "react-responsive-carousel/lib/styles/carousel.min.css";
// import { Carousel } from "react-responsive-carousel";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const MyCarousel = () => {
    const img = [
        {
            src: "https://filestoragebucket.blob.core.windows.net/files/silde1.png",
            alt: "image1"
        },
        {
            src: "https://filestoragebucket.blob.core.windows.net/files/slide2.png",
            alt: "image2"
        },
        {
            src: "https://filestoragebucket.blob.core.windows.net/files/silde3.png",
            alt: "image3"
        },
    ];

    const stats = [
        { name: 'Offices worldwide', value: '12' },
        { name: 'Full-time colleagues', value: '300+' },
        { name: 'Hours per week', value: '40' },
        { name: 'Paid time off', value: 'Unlimited' },
    ]

    return (
        <div className="relative min-h-[510px]">
            <img
                alt=""
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=focalpoint&fp-y=.8&w=2830&h=1500&q=80&blend=111827&sat=-100&exp=15&blend-mode=multiply"
                className="absolute inset-0 -z-10 h-full w-full object-cover object-right md:object-center"
            />
            <div className="flex justify-center">

                <div className="w-1/2 container px-14">

                    <Carousel
                        opts={{
                            loop: true,
                        }}
                    >
                        <CarouselContent>
                            {img.map((item, index) => (
                                <CarouselItem key={index}>
                                    <div className="p-6 flex justify-center">
                                        <img
                                            src={item.src}
                                            alt={item.alt}
                                            className="w-[472px] h-[256px] rounded-lg shadow-md"
                                        />
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                    </Carousel>
                </div>
                <div className="w-1/2 py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl lg:mx-0">
                            <h2 className="text-2l font-semibold tracking-tight text-white sm:text-5xl">Welcome to Cursus System</h2>
                            <p className="mt-8 text-pretty text-lg font-medium text-gray-300 sm:text-xl/8">
                                Transform your skills into success with Cursus - Where knowledge meets opportunity.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
            <div className="mx-10 my-5">
                <dl className=" grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.name} className="flex flex-col-reverse gap-1 items-center p-6 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 shadow-xl transition-transform">
                            <dt className="text-base/7 text-gray-300">{stat.name}</dt>
                            <dd className="text-4xl font-semibold tracking-tight text-white">{stat.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
};

export default MyCarousel;
