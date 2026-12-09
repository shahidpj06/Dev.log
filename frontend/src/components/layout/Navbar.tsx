const Navbar = () => {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl flex items-ceter justify-between px-6 py-4">
        <a href="/" className="text-2xl font-bold text-slate-900">
          Dev<span className="text-blue-600">Log</span>
        </a>

        <div className="flex items-center gap-6">
          <a
            href="#posts"
            className="text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            Articles
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            About
          </a>
          <a
            href="#signin"
            className="rounded-md bg-blue-500 px-2 py-1 text-sm font-medium text-white hover:text-blue-700"
          >
            SignIn
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
