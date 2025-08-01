import { Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>
          Written by Bree Bernabe and Alekxie Castaños, Designed by Shami
          Sawalha, Developed by Paige Carbonell, Cheska Huang, and Abby Montayre
        </p>
      </footer>
    </>
  );
}
