import { Lexend } from "@next/font/google";

export const lexend = Lexend({ weight: ["500", "600"], subsets: ["latin"] });

export default function FontLexend({ ...props }) {
  return (
    <>
      <div className={lexend.className}>{props.children}</div>
    </>
  );
}
