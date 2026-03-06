import criterio1 from "../asset/criterio1.png"
import criterio1_1 from "../asset/criterio1.1.png"
import criterio2 from "../asset/criterio2.png"
import criterio3 from "../asset/criterio3.png"
import criterio3_1 from "../asset/criterio3.1.png"
import criterio3_2 from "../asset/criterio3.2.png"
import criterio4 from "../asset/criterio4.png"
import criterio4_1 from "../asset/criterio4.1.png"
import criterio4_2 from "../asset/criterio4.2.png"
import criterio4_3 from "../asset/criterio4.3.png"
import criterio4_4 from "../asset/criterio4.4.png"
import criterio5 from "../asset/criterio5.png"
import criterio5_1 from "../asset/criterio5.1.png"
import criterio6 from "../asset/criterio6.png"
import criterio6_1 from "../asset/criterio6.1.png"
import criterio6_2 from "../asset/criterio6.2.png"
import criterio6_3 from "../asset/criterio6.3.png"
import criterio6_4 from "../asset/criterio6.4.png"
import criterio8 from "../asset/criterio8.png"

export default function Inventario() {
    return (
        <div className="max-w-[1300px] w-full space-y-6 px-4">
            {/* Card 1 */}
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
                </tbody>
              </table>
            </div>
            <div className="w-[500px] max-w-[100vw] p-4 mx-auto">
                <img
                src={criterio1}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio1_1}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
            </div>
            </nav>
        {/* Card 2 */}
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
                    <td className="border px-2 py-1">Criterio 2</td>
                    <td className="border px-2 py-1">
                      Uso de hooks principales: useState y useEffect.
                    </td>
                    <td className="border px-2 py-1 text-center">2</td>
                    <td className="border px-2 py-1 text-center">10%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-[500px] max-w-[100vw] p-4 mx-auto">
                <img
                src={criterio2}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
            </div>
            </nav>
        {/* Card 3 */}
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
                    <td className="border px-2 py-1">Criterio 3</td>
                    <td className="border px-2 py-1">
                      Implementación de un custom hook usado en algún componente.
                    </td>
                    <td className="border px-2 py-1 text-center">4</td>
                    <td className="border px-2 py-1 text-center">20%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-[500px] max-w-[100vw] p-4 mx-auto">
                <img
                src={criterio3}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio3_1}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio3_2}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
            </div>
            </nav>
        {/* Card 4 */}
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
                    <td className="border px-2 py-1">Criterio 4</td>
                    <td className="border px-2 py-1">
                      Uso de React Router para generar diferentes rutas dentro de la aplicación.
                    </td>
                    <td className="border px-2 py-1 text-center">2</td>
                    <td className="border px-2 py-1 text-center">10%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-[500px] max-w-[100vw] p-4 mx-auto">
                <img
                src={criterio4}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio4_1}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio4_2}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio4_3}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio4_4}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
            </div>

            </nav>
        {/* Card 5 */}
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
                    <td className="border px-2 py-1">Criterio 5</td>
                    <td className="border px-2 py-1">
                      Modificación del estilo usando CSS con metodología BEM.
                    </td>
                    <td className="border px-2 py-1 text-center">2</td>
                    <td className="border px-2 py-1 text-center">10%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-[500px] max-w-[100vw] p-4 mx-auto">
                <img
                src={criterio5}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio5_1}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
            </div>

            </nav>
        {/* Card 6 */}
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
                    <td className="border px-2 py-1">Criterio 6</td>
                    <td className="border px-2 py-1">
                      Implementación de vistas necesarias para la funcionalidad mínima.
                    </td>
                    <td className="border px-2 py-1 text-center">3</td>
                    <td className="border px-2 py-1 text-center">15%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-[500px] max-w-[100vw] p-4 mx-auto">
                <img
                src={criterio6}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio6_1}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio6_2}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio6_3}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
                <img
                src={criterio6_4}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
            </div>

            </nav>
        {/* Card 7 */}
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
                    <td className="border px-2 py-1">Criterio 7</td>
                    <td className="border px-2 py-1">
                      Elaboración de video demostrativo que cubra todo lo solicitado.
                    </td>
                    <td className="border px-2 py-1 text-center">2</td>
                    <td className="border px-2 py-1 text-center">10%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            </nav>
        {/* Card 8 */}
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
                    <td className="border px-2 py-1">Criterio 8</td>
                    <td className="border px-2 py-1">Despliegue en Vercel.</td>
                    <td className="border px-2 py-1 text-center">1</td>
                    <td className="border px-2 py-1 text-center">5%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="w-[500px] max-w-[100vw] p-4 mx-auto">
                <img
                src={criterio8}
                alt="React Router"
                className="block w-full rounded-lg border border-gray-300 dark:border-gray-700"
                />
            </div>

            </nav>
        </div>
        
    );
}