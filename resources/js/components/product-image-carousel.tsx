import type { InertiaLinkProps } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface ProductImageCarouselProps {
    images: string[];
    alt: string;
    href?: InertiaLinkProps['href'];
    badge?: ReactNode;
    aspectClass?: string;
    autoPlayOnHover?: boolean;
    autoPlayIntervalMs?: number;
    showThumbnails?: boolean;
}

export default function ProductImageCarousel({
    images,
    alt,
    href,
    badge,
    aspectClass = 'aspect-[16/10]',
    autoPlayOnHover = true,
    autoPlayIntervalMs = 1500,
    showThumbnails = false,
}: ProductImageCarouselProps) {
    const slides =
        images.length > 0 ? images : ['/images/fentec/bikes/frame-04.jpg'];
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const touchStartX = useRef<number | null>(null);

    const hasMultiple = slides.length > 1;

    const goNext = useCallback(() => {
        setActiveIndex((current) => (current + 1) % slides.length);
    }, [slides.length]);

    const goPrev = useCallback(() => {
        setActiveIndex(
            (current) => (current - 1 + slides.length) % slides.length,
        );
    }, [slides.length]);

    useEffect(() => {
        if (!autoPlayOnHover || !isHovered || !hasMultiple) {
            return;
        }

        const timer = window.setInterval(goNext, autoPlayIntervalMs);
        return () => window.clearInterval(timer);
    }, [autoPlayOnHover, isHovered, hasMultiple, autoPlayIntervalMs, goNext]);

    function handlePrevClick(e: React.MouseEvent) {
        e.preventDefault();
        e.stopPropagation();
        goPrev();
    }

    function handleNextClick(e: React.MouseEvent) {
        e.preventDefault();
        e.stopPropagation();
        goNext();
    }

    function handleDotClick(e: React.MouseEvent, index: number) {
        e.preventDefault();
        e.stopPropagation();
        setActiveIndex(index);
    }

    function handleTouchStart(e: React.TouchEvent) {
        touchStartX.current = e.touches[0]?.clientX ?? null;
    }

    function handleTouchEnd(e: React.TouchEvent) {
        if (touchStartX.current === null || !hasMultiple) {
            return;
        }
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = touchStartX.current - endX;
        touchStartX.current = null;

        if (Math.abs(delta) > 35) {
            if (delta > 0) {
                goNext();
            } else {
                goPrev();
            }
        }
    }

    function handleKeyDown(e: React.KeyboardEvent) {
        if (!hasMultiple) {
            return;
        }
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            goNext();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goPrev();
        }
    }

    const stageContent = (
        <div
            className="flex h-full w-full transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
            {slides.map((src, idx) => (
                <div
                    key={`${src}-${idx}`}
                    className="flex h-full w-full shrink-0 items-center justify-center bg-white p-6 sm:p-8"
                >
                    <img
                        src={src}
                        alt={`${alt} — ${idx + 1}`}
                        draggable={false}
                        className="max-h-full w-full object-contain transition-transform duration-300 ease-out group-hover/carousel:scale-[1.03]"
                    />
                </div>
            ))}
        </div>
    );

    return (
        <div className="flex flex-col gap-4">
            <div
                dir="ltr"
                tabIndex={hasMultiple ? 0 : undefined}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onKeyDown={handleKeyDown}
                data-carousel-active={activeIndex}
                className={`group/carousel fentec-image-float relative overflow-hidden rounded-3xl bg-white outline-none ${aspectClass}`}
            >
                {href ? (
                    <Link
                        href={href}
                        className="block h-full w-full"
                        tabIndex={-1}
                    >
                        {stageContent}
                    </Link>
                ) : (
                    stageContent
                )}

                {badge}

                {/* Frosted Glass Circular Left / Right Arrows (hidden until hover) */}
                {hasMultiple && (
                    <>
                        <button
                            type="button"
                            onClick={handlePrevClick}
                            aria-label="Previous image"
                            data-carousel-prev
                            className="fentec-glass absolute top-1/2 left-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#371712] opacity-0 transition-all duration-200 hover:bg-[#FF7300] hover:text-white focus:opacity-100 group-hover/carousel:opacity-100"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={handleNextClick}
                            aria-label="Next image"
                            data-carousel-next
                            className="fentec-glass absolute top-1/2 right-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#371712] opacity-0 transition-all duration-200 hover:bg-[#FF7300] hover:text-white focus:opacity-100 group-hover/carousel:opacity-100"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>

                        {/* Soft Pill Progress Indicators */}
                        <div className="absolute right-6 bottom-3 left-6 z-10 flex items-center justify-center gap-1.5 opacity-70 transition-opacity duration-200 group-hover/carousel:opacity-100">
                            {slides.map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={(e) => handleDotClick(e, idx)}
                                    aria-label={`Image ${idx + 1}`}
                                    data-carousel-dot={idx}
                                    className="py-1"
                                >
                                    <span
                                        className={`block h-1.5 rounded-full transition-all duration-200 ${
                                            idx === activeIndex
                                                ? 'w-6 bg-[#FF7300]'
                                                : 'w-2 bg-[#DDD5D0] hover:bg-[#8B7A76]'
                                        }`}
                                    />
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {showThumbnails && hasMultiple && (
                <div
                    dir="ltr"
                    className="grid gap-3"
                    style={{
                        gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))`,
                    }}
                >
                    {slides.map((src, idx) => (
                        <button
                            key={`${src}-thumb-${idx}`}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            className={`aspect-[16/10] overflow-hidden rounded-2xl bg-white p-2.5 transition-all duration-200 ${
                                activeIndex === idx
                                    ? 'opacity-100 shadow-[0_10px_26px_-10px_rgba(255,115,0,0.38)] ring-2 ring-[#FF7300]/70'
                                    : 'opacity-65 shadow-[0_6px_18px_-10px_rgba(55,23,18,0.12)] hover:opacity-100'
                            }`}
                        >
                            <img
                                src={src}
                                alt={`${alt} thumbnail ${idx + 1}`}
                                className="h-full w-full object-contain"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
