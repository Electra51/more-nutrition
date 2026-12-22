// import MoreLogo from "@/components/common/MoreLogo";
// import ArrowUpRightIcon from "@/components/icons/ArrowUpRightIcon";
// import Link from "next/link";

// const HomePage = () => {
//     return (
//         <div>
//             <MoreLogo
//                 className="w-[50%] h-auto text-primary mx-auto"
//                 role="img"
//                 aria-label="More logo"
//             />

//             {/* buy now button */}
//             <div className="flex shrink-0 items-center gap-1.5 justify-self-center md:gap-2 mt-12">
//                 {/* buy button */}
//                 <Link
//                     href="/shop"
//                     className=" group inline-flex shrink-0 items-center font-semibold text-primary [--arrow-size:32px] [--label-width:84px] sm:[--arrow-size:36px] sm:[--label-width:96px] md:[--arrow-size:40px] md:[--label-width:112px] lg:[--arrow-size:56px] lg:[--label-width:152px]"
//                 >
//                     {/* Arrow */}
//                     <span className=" flex shrink-0 items-center justify-center size-(--arrow-size) rounded-full bg-[#E6EEDF] transition-transform duration-450 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-(--label-width) motion-reduce:transition-none">
//                         <ArrowUpRightIcon className="size-4 md:size-5 lg:size-6" />
//                     </span>

//                     {/* Buy now */}
//                     <span className=" flex shrink-0 items-center justify-center h-(--arrow-size) w-(--label-width) whitespace-nowrap rounded-full bg-[#E6EEDF] text-sm sm:text-base md:text-lg lg:text-3xl transition-transform duration-450 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-x-(--arrow-size) motion-reduce:transition-none">
//                         Buy Now
//                     </span>
//                 </Link>
//             </div>
//         </div>
//     );
// };

// export default HomePage;

import CurvedMarquee from "@/components/common/CurvedMarquee";
import HeroStage from "@/components/common/HeroStage";
import MoreLogo from "@/components/common/MoreLogo";
import PillButton from "@/components/common/PillButton";

const HomePage = () => {
    return (
        <main>
            <section className="overflow-hidden px-4 pt-4">
                <MoreLogo
                    className="mx-auto h-auto w-[80%] text-primary md:w-[60%] lg:w-[50%]"
                    role="img"
                    aria-label="More logo"
                />

                <div className="mt-6 flex justify-center lg:mt-10">
                    <PillButton href="/shop" label="Buy now" tone="dark" />
                </div>

                <div className="mx-auto mt-6 grid max-w-7xl items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
                    <HeroStage />

                    <div className="mx-auto max-w-md pb-10 text-center">
                        <h1 className="text-5xl font-extrabold uppercase leading-[0.9] text-primary md:text-6xl xl:text-8xl">
                            <span className="block text-white">Matcha</span>
                            meets protein
                        </h1>
                        <p className="mt-5 text-base text-primary md:text-lg xl:text-2xl">
                            Our More Protein Iced Matcha Latte blends matcha
                            with protein and glucomannan, a natural fiber that
                            supports weight loss.
                        </p>
                    </div>
                </div>
            </section>

            <div className="">
                <CurvedMarquee />
            </div>

            <section
                id="nutrition"
                className="bg-[#E6EEDF] px-4 py-16 text-center"
            >
                <h2 className="text-3xl font-bold leading-tight text-primary md:text-5xl">
                    You deserve the best.
                    <br />
                    You deserve More:
                    <span className="block text-primary">
                        Iced Matcha Latte.
                    </span>
                </h2>
            </section>
        </main>
    );
};

export default HomePage;
