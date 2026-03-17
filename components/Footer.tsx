export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white text-center py-8 mt-auto">
      <p className="text-sm opacity-60">
        &copy; {new Date().getFullYear()} My Portfolio. All Rights Reserved.
      </p>
    </footer>
  );
}
