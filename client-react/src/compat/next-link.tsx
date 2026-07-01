import type { ReactNode } from "react";
import { Link as RouterLink, type LinkProps as RouterLinkProps } from "react-router-dom";

type NextLikeLinkProps = Omit<RouterLinkProps, "to"> & {
  href: string;
  children?: ReactNode;
};

export default function Link({ href, replace, children, ...rest }: NextLikeLinkProps) {
  return (
    <RouterLink to={href} replace={replace} {...rest}>
      {children}
    </RouterLink>
  );
}
