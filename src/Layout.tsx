import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="size-full flex flex-col justify-between">
      <main className="text-black size-full bg-cover bg-no-repeat bg-[url(/assets/Landing.svg)] bg-center">
        <Outlet />
      </main>
      <footer className="flex items-center pl-4 w-screen h-8 bg-linear-to-l from-[rgba(252,214,102,0.82)] to-primary to-99%">
        <p className="text-white">
          Written by Bree Bernabe and Alekxie Castaños, Designed by Shami
          Sawalha, Developed by Paige Carbonell, Cheska Huang, and Abby Montayre
        </p>
      </footer>
    </div>
  );
}
