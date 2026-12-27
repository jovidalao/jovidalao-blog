import styles from "./PhoneShot.module.css";

/** A screenshot inside Apple's iPhone bezel. The artwork's source is in docs/DEVICE_ARTWORK.md. */
export function PhoneShot({ src, alt, className }: { src: string; alt: string; className?: string }) {
	return (
		<div className={[styles.phone, className].filter(Boolean).join(" ")}>
			<div className={styles.phoneScreen}>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img className={styles.screenImg} src={src} alt={alt} loading="lazy" />
			</div>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img className={styles.deviceBezel} src="/converloop/devices/iphone-16-pro-black-titanium.webp" alt="" aria-hidden="true" width={1080} height={2208} loading="lazy" />
		</div>
	);
}
