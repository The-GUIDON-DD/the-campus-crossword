import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="w-full h-dvh flex flex-col gap-0 bg-cover bg-no-repeat bg-[url(/assets/Landing.png)] bg-center">
      <main className="text-black w-full flex flex-col items-center grow">
        <Outlet />
      </main>
      <footer className="hidden lg:flex items-center grow-0 pl-4 w-screen h-8 py-2 bg-[rgba(19,62,128,0.5)] font-body text-sm backdrop-blur-xs">
        <p className="text-white">
          Written by Bree Bernabe and Alekxie Castaños, Designed by Shami
          Sawalha, Developed by Paige Carbonell, Cheska Huang, Waleed Lugod, and
          Abby Montayre
        </p>
      </footer>
    </div>
  );
}
