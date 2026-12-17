"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const PortfolioShell: IPortfolioShellComponent<IPortfolioShellProps> = (props) => {
  const { children } = props;
  const isCreator = usePathname() === "/creator";

  return (
    <>
      {!isCreator && <Header />}
      <main className="flex flex-1 flex-col">{children}</main>
      {!isCreator && <Footer />}
    </>
  );
};

export { PortfolioShell };
