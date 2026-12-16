import Logo from "@/components/Logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (<div className="grid min-h-screen place-items-center bg-slate-50 px-5 py-10"><div className="w-full max-w-md"><div className="mb-6 flex justify-center"><Logo h={52} /></div><div className="card">{children}</div></div></div>);
}
