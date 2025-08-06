import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="w-full h-dvh flex flex-col gap-0">
      <main className="text-black w-full flex flex-col items-center grow py-10">
        <Outlet />
      </main>
      <footer className="grow-0 pl-4 w-screen py-2 bg-[rgba(19,62,128,0.6)] backdrop-blur-xs">
        <p className="text-white text-center w-full font-footer text-bold">
          Written by Bree Bernabe and Alekxie Castaños, Designed by Shami
          Sawalha, Developed by Paige Carbonell, Cheska Huang, Waleed Lugod, and
          Abby Montayre
        </p>
      </footer>
    </div>
  );
}
