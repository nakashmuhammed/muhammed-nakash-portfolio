export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-800 p-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <h1 className="text-xl font-bold">MN</h1>

        <ul className="flex gap-6">
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </div>
    </nav>
  );
}