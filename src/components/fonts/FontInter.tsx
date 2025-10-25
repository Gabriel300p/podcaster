import { Inter } from "@next/font/google";

export const inter = Inter({
  weight: "400",
  subsets: ["latin"],
});

export default function FontInter({ ...props }) {
  return <div className={inter.className}>{props.children}</div>;
}
