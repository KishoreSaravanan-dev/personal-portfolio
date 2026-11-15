'use client';

/**
 * Component: Cards Stack
 * Author: Systaliko UI / YoucefBnm
 * License: MIT
 * Reference: https://21st.dev/@youcefbnm/components/cards-stack
 *
 * Sticky cards stack displaying one card at a time overlapping the previous card.
 * Stabilized against layout projection conflicts and 3D subpixel jitter during scroll.
 */

import * as React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CardStickyProps extends HTMLMotionProps<'div'> {
  index?: number;
  incrementY?: number;
  incrementZ?: number;
  baseTop?: number;
  reduceMotion?: boolean;
}

export const CardsStackContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLProps<HTMLDivElement>
>(({ children, className, style, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('relative w-full', className)}
      style={{ ...style }}
      {...props}
    >
      {children}
    </div>
  );
});
CardsStackContainer.displayName = 'CardsStackContainer';

// Export ContainerScroll for exact 21st.dev usage example compatibility
export const ContainerScroll = CardsStackContainer;

export const CardSticky = React.forwardRef<HTMLDivElement, CardStickyProps>(
  (
    {
      index = 1,
      incrementY = 10,
      incrementZ = 10,
      baseTop = 0,
      reduceMotion = false,
      children,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const y = baseTop + index * incrementY;
    const z = index * incrementZ;

    return (
      <motion.div
        ref={ref}
        layout={false}
        style={{
          top: reduceMotion ? undefined : (style?.top !== undefined ? style.top : y),
          zIndex: reduceMotion ? undefined : (style?.zIndex !== undefined ? style.zIndex : z),
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          willChange: reduceMotion ? undefined : 'top',
          ...style,
        }}
        className={cn(reduceMotion ? 'relative' : 'sticky', className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);
CardSticky.displayName = 'CardSticky';
