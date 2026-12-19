import "./style.css";
export const metadata = {
  title: "Sunlogics Solar & Electrical | Brisbane · Independent concept",
  description:
    "Explore rooftop solar, battery storage and electrical services in Brisbane. Unofficial interactive redesign.",
  robots: { index: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
