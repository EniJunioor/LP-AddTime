// components/mobile-footer.tsx

export function MobileFooter() {
  return (
    // Este footer só será visível em telas menores que 'md'
    <footer className="md:hidden row-start-3 flex gap-6 items-center justify-center">
      <a href="#" className="hover:underline">Learn</a>
      <a href="#" className="hover:underline">Examples</a>
      <a href="#" className="hover:underline">Docs</a>
    </footer>
  );
}
