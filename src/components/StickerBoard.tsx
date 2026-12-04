"use client";

/*
  Stickers to pick up, as the canvas does: the story phone's and the home page's.
  A sticker's x, y are its centre and w its width, in widths of the nearest
  inline-size container; kind picks its shadow (StickerShadow: paper on paper,
  cutout, text, flat art).
*/

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { vars } from "./PeeldayStickerArt";
import st from "./PeeldayStory.module.css";

export type Kind = "card" | "cutout" | "text" | "flat";
export type Spot = { key: string; x: number; y: number; w: number; r: number; kind: Kind; node: ReactNode; fresh?: boolean };

/** Pick up and move the stickers inside `root`: mouse at once, touch after a short hold so a swipe still scrolls. */
export function useDrag(root: RefObject<HTMLElement | null>, enabled: boolean) {
	useEffect(() => {
		const el = root.current;
		if (!el || !enabled) return;
		let z = 100;
		let hold = 0;
		let drag: null | { slot: HTMLElement; id: number; x0: number; y0: number; dx0: number; dy0: number; lifted: boolean; box: number[] } = null;

		const lift = () => {
			if (!drag) return;
			const b = el.getBoundingClientRect();
			const r = drag.slot.getBoundingClientRect();
			const { dx0, dy0 } = drag;
			// Keep the sticker on the page, clear of its edge by the lift and the die-cut rim; one already over an edge may stay there.
			const m = 10;
			drag.box = [dx0 + Math.min(0, b.left + m - r.left), dx0 + Math.max(0, b.right - m - r.right), dy0 + Math.min(0, b.top + m - r.top), dy0 + Math.max(0, b.bottom - m - r.bottom)];
			drag.lifted = true;
			drag.slot.dataset.lifted = "";
			drag.slot.style.zIndex = String(++z);
			drag.slot.setPointerCapture?.(drag.id);
		};
		const down = (e: PointerEvent) => {
			const slot = (e.target as Element).closest<HTMLElement>("[data-key]");
			if (!slot || e.button > 0 || drag) return;
			drag = { slot, id: e.pointerId, x0: e.clientX, y0: e.clientY, dx0: Number(slot.dataset.dx ?? 0), dy0: Number(slot.dataset.dy ?? 0), lifted: false, box: [] };
			if (e.pointerType === "mouse") {
				e.preventDefault();
				lift();
			} else hold = window.setTimeout(lift, 260);
		};
		const move = (e: PointerEvent) => {
			if (!drag || e.pointerId !== drag.id) return;
			const mx = e.clientX - drag.x0;
			const my = e.clientY - drag.y0;
			if (!drag.lifted) {
				if (Math.hypot(mx, my) > 8) end(e); // a swipe, not a pickup
				return;
			}
			const [minX, maxX, minY, maxY] = drag.box;
			const dx = Math.min(maxX, Math.max(minX, drag.dx0 + mx));
			const dy = Math.min(maxY, Math.max(minY, drag.dy0 + my));
			drag.slot.dataset.dx = String(dx);
			drag.slot.dataset.dy = String(dy);
			drag.slot.style.setProperty("--dx", `${dx}px`);
			drag.slot.style.setProperty("--dy", `${dy}px`);
		};
		const end = (e: PointerEvent) => {
			if (!drag || e.pointerId !== drag.id) return;
			window.clearTimeout(hold);
			delete drag.slot.dataset.lifted;
			drag = null;
		};
		const holdScroll = (e: TouchEvent) => {
			if (drag?.lifted) e.preventDefault();
		};
		el.addEventListener("pointerdown", down);
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", end);
		window.addEventListener("pointercancel", end);
		el.addEventListener("touchmove", holdScroll, { passive: false });
		return () => {
			window.clearTimeout(hold);
			el.removeEventListener("pointerdown", down);
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", end);
			window.removeEventListener("pointercancel", end);
			el.removeEventListener("touchmove", holdScroll);
		};
	}, [root, enabled]);
}

export function Slot({ spot, i, still }: { spot: Spot; i: number; still?: boolean }) {
	return (
		<div
			data-key={still ? undefined : spot.key}
			data-kind={spot.kind}
			data-fresh={spot.fresh || undefined}
			data-still={still || undefined}
			className={st.slot}
			style={vars({ "--x": `${spot.x}cqw`, "--y": `${spot.y}cqw`, "--w": spot.w, "--r": `${spot.r}deg`, "--i": i, "--fx": `${50 - spot.x}cqw`, "--fy": `${203 - spot.y}cqw` })}
		>
			<div className={st.pose}>{spot.node}</div>
		</div>
	);
}

/** Stickers on a web page: they land once the board scrolls into view. `filters` renders the die-cut edges, once a page. */
export function StickerBoard({ spots, className, filters }: { spots: Spot[]; className?: string; filters?: boolean }) {
	const ref = useRef<HTMLDivElement>(null);
	const [seen, setSeen] = useState(false);
	useDrag(ref, true);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			setSeen(true);
			io.disconnect();
		}, { threshold: 0.3 });
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return (
		<div ref={ref} className={`${st.board} ${className ?? ""}`} data-in={seen || undefined} aria-hidden="true">
			{spots.map((spot, i) => <Slot key={spot.key} spot={spot} i={i} />)}
			{filters ? <svg className={st.filters} focusable="false"><StickerFilters /></svg> : null}
		</div>
	);
}

/** Die-cut edges: blur the alpha, then threshold it into a rounded outline, as the app's cutout styles do. */
export function StickerFilters() {
	const band = (blur: number, color: string, result: string) => (
		<>
			<feGaussianBlur in="SourceAlpha" stdDeviation={blur} result={`${result}-blur`} />
			<feComponentTransfer in={`${result}-blur`} result={`${result}-mask`}>
				<feFuncA type="linear" slope="14" intercept="-0.9" />
			</feComponentTransfer>
			<feFlood floodColor={color} result={`${result}-ink`} />
			<feComposite in={`${result}-ink`} in2={`${result}-mask`} operator="in" result={result} />
		</>
	);
	return (
		<defs>
			<filter id="pd-rim" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
				{band(2.6, "#fff", "rim")}
				<feMerge><feMergeNode in="rim" /><feMergeNode in="SourceGraphic" /></feMerge>
			</filter>
			<filter id="pd-backing" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
				{band(2, "#fff", "rim")}
				{band(5, "#c84b45", "back")}
				<feOffset in="back" dx="2" dy="3" result="backOff" />
				<feMerge><feMergeNode in="backOff" /><feMergeNode in="rim" /><feMergeNode in="SourceGraphic" /></feMerge>
			</filter>
			<filter id="pd-rainbow" x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
				{band(7.6, "#f2555a", "b0")}
				{band(6.5, "#ffb347", "b1")}
				{band(5.4, "#fbe463", "b2")}
				{band(4.4, "#52c878", "b3")}
				{band(3.4, "#4d86f7", "b4")}
				{band(2.4, "#9a62e8", "b5")}
				{band(1.3, "#fff", "b6")}
				<feMerge>
					<feMergeNode in="b0" /><feMergeNode in="b1" /><feMergeNode in="b2" /><feMergeNode in="b3" />
					<feMergeNode in="b4" /><feMergeNode in="b5" /><feMergeNode in="b6" /><feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
			<filter id="pd-neon" x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
				{band(3.4, "#f5a8bc", "tube")}
				<feGaussianBlur in="tube" stdDeviation="5.5" result="glow" />
				{band(1.3, "#fff", "core")}
				<feMerge>
					<feMergeNode in="glow" /><feMergeNode in="glow" /><feMergeNode in="tube" /><feMergeNode in="core" /><feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
		</defs>
	);
}
