/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_API_URL?: string;
	readonly VITE_STRIPE_PUBLIC_KEY?: string;
	readonly NEXT_PUBLIC_API_URL?: string;
	readonly NEXT_PUBLIC_STRIPE_PUBLIC_KEY?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}

declare module "*.css";

declare module "swiper/css";
declare module "swiper/css/navigation";
declare module "swiper/css/pagination";
declare module "swiper/css/effect-fade";
