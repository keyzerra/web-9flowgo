import Shell from "@/components/Shell";
import { homeMetadata, viewport } from "@/lib/site";

export { viewport };
export const metadata = homeMetadata("en");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
