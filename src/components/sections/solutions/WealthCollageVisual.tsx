import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '@/src/lib/motion';
import { cn } from '@/src/lib/utils';

gsap.registerPlugin(useGSAP);

export type WealthCollageVisualProps = {
  gifSrc: string;
  gifAlt: string;
  netWorthLabel?: string;
  netWorthValue: string;
  netWorthSub: string;
  returnsLabel?: string;
  returnsValue: string;
  /** Show upward arrow when the figure is a positive return (default true). */
  returnsTrend?: boolean;
  advisorImage: string;
  advisorAlt: string;
  advisorCta?: string;
  advisorHref?: string;
  className?: string;
};

/**
 * Savvy-style right-column collage only (graph + floating cards).
 * Markup/layout in `_wealth-collage.scss`; tokens from `--oc-color-*`.
 */
export function WealthCollageVisual({
  gifSrc,
  gifAlt,
  netWorthLabel = 'Portfolio value',
  netWorthValue,
  netWorthSub,
  returnsLabel = 'Returns',
  returnsValue,
  returnsTrend = true,
  advisorImage,
  advisorAlt,
  advisorCta = 'Chat with an advisor',
  advisorHref = '/contact',
  className,
}: WealthCollageVisualProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || prefersReducedMotion()) return;

      const floaters = root.querySelectorAll<HTMLElement>('[data-float]');
      floaters.forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -8 : 6,
          duration: 2.8 + i * 0.4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: i * 0.25,
        });
      });

    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className={cn('oc-wealth-collage', className)}
      data-oc-wealth-collage
    >
      <div className="oc-wealth-collage__plane" />

      <div className="oc-wealth-collage__chart-wrap">
        <img
          src={gifSrc}
          alt={gifAlt}
          className="oc-wealth-collage__chart h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="oc-wealth-collage__stage">
        <div data-float className="oc-wealth-collage__net">
          <p className="oc-wealth-collage__net-label">{netWorthLabel}</p>
          <p className="oc-wealth-collage__net-value">{netWorthValue}</p>
          <p className="oc-wealth-collage__net-sub">{netWorthSub}</p>
        </div>

        <div data-float className="oc-wealth-collage__returns">
          <p className="oc-wealth-collage__returns-label">{returnsLabel}</p>
          <p className="oc-wealth-collage__returns-value">
            {returnsTrend ? (
              <ArrowUp
                className="oc-wealth-collage__trend-icon"
                strokeWidth={1.75}
                aria-hidden
              />
            ) : null}
            <span>{returnsValue}</span>
          </p>
        </div>

        <Link
          data-float
          to={advisorHref}
          className="oc-wealth-collage__advisor"
          tabIndex={-1}
        >
          <span className="oc-wealth-collage__avatar-wrap">
            <img
              src={advisorImage}
              alt={advisorAlt}
              className="oc-wealth-collage__avatar"
              loading="eager"
              decoding="async"
            />
            <span className="oc-wealth-collage__online" aria-hidden />
          </span>
          <span className="oc-wealth-collage__chat-label">{advisorCta}</span>
          <ArrowUpRight
            className="oc-wealth-collage__chat-icon"
            strokeWidth={2}
            aria-hidden
          />
        </Link>
      </div>
    </div>
  );
}
