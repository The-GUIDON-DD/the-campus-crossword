import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="w-full flex flex-col gap-0">
      <main className="text-black min-h-dvh w-full flex flex-col items-center grow py-10">
        <Outlet />
      </main>
      <footer className="hidden lg:block grow-0 pl-4 w-full py-2 bg-[rgba(19,62,128,0.6)] backdrop-blur-xs">
        <p className="text-white text-center w-full font-footer font-normal">
          Written by <strong>Bree Bernabe</strong> and{" "}
          <strong>Alekxie Castaños</strong>, Designed by{" "}
          <strong>Shami Sawalha</strong>, Developed by{" "}
          <strong>Paige Carbonell</strong>, <strong>Cheska Huang</strong>,{" "}
          <strong>Waleed Lugod</strong>, and <strong>Abby Montayre</strong>
        </p>
      </footer>
    </div>
  );
}
