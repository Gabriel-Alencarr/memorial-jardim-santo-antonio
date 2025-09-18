import { useScrollToTop } from "@/hooks/use-scroll-to-top";

interface ScrollToTopProps {
  children: React.ReactNode;
}

const ScrollToTop = ({ children }: ScrollToTopProps) => {
  useScrollToTop();
  return <>{children}</>;
};

export default ScrollToTop;
