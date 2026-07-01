import type { CSSProperties, ImgHTMLAttributes } from "react";

type NextImageSrc = string | { src?: string };

type NextLikeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: NextImageSrc;
  width?: number;
  height?: number;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  quality?: number;
};

function resolveSrc(src: NextImageSrc): string {
  if (typeof src === "string") return src;
  return src?.src ?? "";
}

export default function Image({
  src,
  alt,
  width,
  height,
  fill,
  style,
  ...rest
}: NextLikeImageProps) {
  const resolved = resolveSrc(src);

  const mergedStyle: CSSProperties | undefined = fill
    ? {
        ...style,
        width: "100%",
        height: "100%",
        objectFit: (style as CSSProperties | undefined)?.objectFit ?? "cover",
      }
    : style;

  return (
    <img
      src={resolved}
      alt={alt ?? ""}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      style={mergedStyle}
      {...rest}
    />
  );
}
