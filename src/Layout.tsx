import { Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <main className="text-black size-full bg-cover bg-no-repeat bg-[url(/assets/Landing.png)] bg-center">
        <Outlet />
      </main>
      <footer className="fixed bottom-0 hidden min-[1150px]:flex items-center pl-4 w-screen h-8 bg-linear-to-l from-[rgba(252,214,102,0.82)] to-primary to-99%">
        <p className="text-white">
          Written by Bree Bernabe and Alekxie Castaños, Designed by Shami
          Sawalha, Developed by Paige Carbonell, Cheska Huang, Waleed Lugod, and
          Abby Montayre
        </p>
      </footer>
    </>
  );
}
