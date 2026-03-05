import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main className="welcome flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        <header className="flex flex-col items-center gap-9">
          <div className="w-[500px] max-w-[100vw] p-4">
            <img
              src={logoLight}
              alt="React Router"
              className="block w-full dark:hidden"
            />
            <img
              src={logoDark}
              alt="React Router"
              className="hidden w-full dark:block"
            />
          </div>
        </header>

        <div className="max-w-[768px] w-full space-y-6 px-4">
          <nav className="rounded-3xl border border-gray-200 p-6 dark:border-gray-700 space-y-4 bg-white dark:bg-[#0d1117]">
            <p className="leading-6 text-gray-700 dark:text-gray-200 text-center text-lg font-semibold">
              RUBRICA DEL CURSO
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-300 dark:border-gray-600 rounded-lg">
                <thead className="bg-blue-100 dark:bg-blue-900 text-gray-900 dark:text-gray-100 text-xs uppercase">
                  <tr>
                    <th className="border border-gray-300 dark:border-gray-600 px-2 py-1 w-20">Criterio</th>
                    <th className="border border-gray-300 dark:border-gray-600 px-2 py-1">Descripción</th>
                    <th className="border border-gray-300 dark:border-gray-600 px-2 py-1 w-24">Puntaje</th>
                    <th className="border border-gray-300 dark:border-gray-600 px-2 py-1 w-20">Peso %</th>
                  </tr>
                </thead>

                <tbody className="text-gray-800 dark:text-gray-200">
                  <tr>
                    <td className="border px-2 py-1">Criterio 1</td>
                    <td className="border px-2 py-1">
                      Implementación de componentes funcionales en React (mínimo 10) usando JSX.
                    </td>
                    <td className="border px-2 py-1 text-center">4</td>
                    <td className="border px-2 py-1 text-center">20%</td>
                  </tr>

                  <tr>
                    <td className="border px-2 py-1">Criterio 2</td>
                    <td className="border px-2 py-1">
                      Uso de hooks principales: useState y useEffect.
                    </td>
                    <td className="border px-2 py-1 text-center">2</td>
                    <td className="border px-2 py-1 text-center">10%</td>
                  </tr>

                  <tr>
                    <td className="border px-2 py-1">Criterio 3</td>
                    <td className="border px-2 py-1">
                      Implementación de un custom hook usado en algún componente.
                    </td>
                    <td className="border px-2 py-1 text-center">4</td>
                    <td className="border px-2 py-1 text-center">20%</td>
                  </tr>

                  <tr>
                    <td className="border px-2 py-1">Criterio 4</td>
                    <td className="border px-2 py-1">
                      Uso de React Router para generar diferentes rutas dentro de la aplicación.
                    </td>
                    <td className="border px-2 py-1 text-center">2</td>
                    <td className="border px-2 py-1 text-center">10%</td>
                  </tr>

                  <tr>
                    <td className="border px-2 py-1">Criterio 5</td>
                    <td className="border px-2 py-1">
                      Modificación del estilo usando CSS con metodología BEM.
                    </td>
                    <td className="border px-2 py-1 text-center">2</td>
                    <td className="border px-2 py-1 text-center">10%</td>
                  </tr>

                  <tr>
                    <td className="border px-2 py-1">Criterio 6</td>
                    <td className="border px-2 py-1">
                      Implementación de vistas necesarias para la funcionalidad mínima.
                    </td>
                    <td className="border px-2 py-1 text-center">3</td>
                    <td className="border px-2 py-1 text-center">15%</td>
                  </tr>

                  <tr>
                    <td className="border px-2 py-1">Criterio 7</td>
                    <td className="border px-2 py-1">
                      Elaboración de video demostrativo que cubra todo lo solicitado.
                    </td>
                    <td className="border px-2 py-1 text-center">2</td>
                    <td className="border px-2 py-1 text-center">10%</td>
                  </tr>

                  <tr>
                    <td className="border px-2 py-1">Criterio 8</td>
                    <td className="border px-2 py-1">Despliegue en Vercel.</td>
                    <td className="border px-2 py-1 text-center">1</td>
                    <td className="border px-2 py-1 text-center">5%</td>
                  </tr>

                  <tr className="bg-gray-100 dark:bg-gray-800 font-bold">
                    <td className="border px-2 py-1" colSpan={2}>TOTAL</td>
                    <td className="border px-2 py-1 text-center">20</td>
                    <td className="border px-2 py-1 text-center">100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </nav>
        </div>
      </div>
    </main>
  );
}
