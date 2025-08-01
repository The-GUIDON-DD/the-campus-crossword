import { Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <main className="size-full bg-cover bg-[url(/assets/Landing.svg)] bg-center">
        <Outlet />
      </main>
      <footer className="w-screen h-10 bg-linear-to-l from-[rgba(252,214,102,0.82) to-primary to-99%">
        <p className="color-white">
          Written by Bree Bernabe and Alekxie Castaños, Designed by Shami
          Sawalha, Developed by Paige Carbonell, Cheska Huang, and Abby Montayre
        </p>
      </footer>
    </>
  );
}
