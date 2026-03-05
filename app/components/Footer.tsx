
export function Footer() {
  return (
    <footer className="footer w-full py-4 mt-10 border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-4 text-center text-sm text-gray-600 dark:text-gray-300">
        <p className="footer__text">
          © {new Date().getFullYear()} Proyecto React – Todos los derechos reservados.
        </p>
        <p className="footer__sub mt-1 text-xs text-gray-500 dark:text-gray-400">
          Desarrollado por Jhony Mamani
        </p>
      </div>
    </footer>
  );
}
