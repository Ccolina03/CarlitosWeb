import { ReactNode } from "react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

export type AuthenticatedLayoutProps = {
  children?: ReactNode;
};

export const AuthenticatedLayout = ({ children }: AuthenticatedLayoutProps) => {
  return (
    <div className="shell min-h-screen w-full text-paper">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
};
