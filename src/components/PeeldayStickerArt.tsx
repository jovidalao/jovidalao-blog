/*
  Peelday's sticker kinds, drawn the way the app's templates draw them, for the
  story phone and the sticker feeds. Sizes inside a sticker are in its own width
  (cqw of the nearest inline-size container), so one sticker reads the same at
  any size. Die-cut edges come from the SVG filters PeeldayStory renders once.
*/

import type { CSSProperties } from "react";
import st from "./PeeldayStory.module.css";

export const EDGES = ["border", "backing", "rainbow", "neon", "sparkle"] as const;
export type Edge = (typeof EDGES)[number];

export const vars = (values: Record<string, string | number>) => values as CSSProperties;

const src = (name: string) => `/peelday/stickers/${name}`;

export function Img({ name, className }: { name: string; className?: string }) {
	// eslint-disable-next-line @next/next/no-img-element
	return <img className={className} src={src(name)} alt="" draggable={false} decoding="async" />;
}

/** Built-in art: weather, flowers, deco, country stamps. */
export function Art({ name }: { name: string }) {
	return <Img name={`${name}.svg`} className={st.art} />;
}

/** cutout_minimal_002 and its edge styles. */
export function Cutout({ name, edge = "border" }: { name: string; edge?: Edge }) {
	return (
		<span className={st.cutout} data-edge={edge}>
			<Img name={`cutout-${name}.webp`} />
			{edge === "sparkle" ? [0, 1, 2].map(i => <Img key={i} name="deco-sparkles.svg" className={st.spark} />) : null}
		</span>
	);
}

/** stamp_classic_001 (or stamp_airmail_001, or stamp_minimal_001's plain face), perforated, with its band label and postmark. */
export function Stamp({ photo, face = "classic1", label }: { photo: string; face?: string; label?: string }) {
	const band = label ?? (face === "airmail" ? "AIR MAIL" : undefined);
	return (
		<span className={st.stamp} data-face={face} style={vars({ "--face": face === "minimal" ? "none" : `url("${src(`stampface-${face}.svg`)}")` })}>
			<Img name={`photo-${photo}.webp`} className={st.stampPhoto} />
			{band ? <span className={st.stampDate}>{band}</span> : null}
			{face === "classic1" || face === "airmail" ? <span className={st.postmark}>PEELDAY</span> : null}
		</span>
	);
}

/** card_instax_classic: the polaroid-classic face, a 132-point square print, a handwritten title. */
export function Instax({ photo, title }: { photo: string; title?: string }) {
	return (
		<span className={st.instax}>
			<Img name={`photo-${photo}.webp`} />
			{title ? <span>{title}</span> : null}
		</span>
	);
}

/** card_frame_003 "Tape Corners". */
export function Taped({ photo }: { photo: string }) {
	return (
		<span className={st.taped}>
			<Img name={`photo-${photo}.webp`} />
			<i /><i /><i /><i />
		</span>
	);
}

/** tape_kraft: a strip of kraft washi with torn ends. */
export function Tape({ text }: { text: string }) {
	return <span className={st.tape}>{text}</span>;
}
