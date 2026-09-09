import { ReactNode } from "react";

export default function Wrapper({ children }: { children: ReactNode }) {
  return (
    <div className="relative my-0 mx-auto lg:my-10 w-full max-w-[1440px] min-h-screen lg:min-h-[calc(100vh-80px)] bg-amber-50 lg:rounded-3xl p-6">
      {children}
    </div>
  )
}
