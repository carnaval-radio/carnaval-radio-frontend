"use client";
import "react-multi-carousel/lib/styles.css";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import Carousel from "react-multi-carousel";
import Image from "next/image";
import { Slide } from "@/types/slideTypes";
import Link from "next/link";
import { getOptimizedImageProps } from "@/src/types/cloudinaryOptimization";

const HeroSlider = ({ slides }: { slides: Slide[] }) => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 1024 },
      items: 1,
    },
    desktop: {
      breakpoint: { max: 1024, min: 800 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 800, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };
  return (
    <div className="min-w-[min(35vw,35rem)] h-full w-full relative group px-2">
      <Carousel
        autoPlay={true}
        autoPlaySpeed={4000}
        infinite={true}
        shouldResetAutoplay={false}
        responsive={responsive}
        customLeftArrow={
          <ArrowFix>
            <div className="absolute ml-2 top-[50%] -translate-x-0 translate-y-[-50%] left-0 text-2xl rounded-full p-2 text-white cursor-pointer bg-tertiary border-4 border-white opacity-70">
              <BsChevronCompactLeft size={25} />
            </div>
          </ArrowFix>
        }
        customRightArrow={
          <ArrowFix>
            <div className="absolute mr-2 top-[50%] -translate-x-0 translate-y-[-50%] text-2xl rounded-full p-2 right-0 text-white cursor-pointer bg-tertiary border-4 border-white opacity-70">
              <BsChevronCompactRight size={25} />
            </div>
          </ArrowFix>
        }
      >
        {slides
          .filter(
            (slide): slide is Slide & { Image: NonNullable<Slide["Image"]> } =>
              slide.Image !== null,
          )
          .map(({ Link: slideLink, Image: { Url } }, i) => {
          const optimizedProps = getOptimizedImageProps(Url, 'hero');
          const imageElement = (
            <Image
              loading="lazy"
              src={optimizedProps.src}
              className="h-[40vh] sm:h-[50vh] md:h-[50vh] lg:h-[450px] xl:h-[500px] rounded-2xl object-cover max-w-full"
              height={500}
              width={1920}
              sizes={optimizedProps.sizes}
              alt={Url}
              placeholder={optimizedProps.placeholder as any}
              blurDataURL={optimizedProps.blurDataURL}
            />
          );

          // if slideLink is external link, use target="_blank" And rel="noopener noreferrer"
          // to determine if link is external or internal check if it starts with http
          const isExternalLink = slideLink?.startsWith("http");

          if (isExternalLink) {
            return (
              <a
                key={i}
                href={slideLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {imageElement}
              </a>
            );
          }
          
          return slideLink ? (
            <Link key={i} href={slideLink}>
              {imageElement}
            </Link>
          ) : (
            <div key={i}>{imageElement}</div>
          );
          })}
      </Carousel>
    </div>
  );
};

const ArrowFix = (arrowProps: any) => {
  const { carouselState, rtl, fetchPriority, children, ...restArrowProps } =
    arrowProps;
  return <span {...restArrowProps}> {children} </span>;
};

export default HeroSlider;
