export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">
        <div>
          <h1 className="text-lg font-bold tracking-widest text-white">
            AVINASH PRABHU
          </h1>
        </div>

        <ul className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <li className="cursor-pointer transition hover:text-white">
            Journey
          </li>

          <li className="cursor-pointer transition hover:text-white">
            Projects
          </li>

          <li className="cursor-pointer transition hover:text-white">
            Beyond Engineering
          </li>

          <li className="cursor-pointer transition hover:text-white">
            Writing
          </li>

          <li className="cursor-pointer transition hover:text-white">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}