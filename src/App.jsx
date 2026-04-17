import { Mail, Phone, Code, User } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50 p-6 flex justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* SIDEBAR */}
        <div className="bg-blue-900 text-white rounded-2xl shadow-xl p-6 flex flex-col justify-between transform hover:scale-[1.01] transition duration-300">

          <div>
            <h1 className="text-3xl font-bold mb-2">Vicente Bixcúl</h1>
            <p className="text-blue-200 mb-6">Desarrollador / Soporte Técnico</p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 hover:text-blue-300 transition">
                <Phone size={16}/> 3285 2243
              </div>
              <div className="flex items-center gap-2 hover:text-blue-300 transition">
                <Mail size={16}/> vbixcul93@gmail.com
              </div>
            </div>

            <hr className="my-6 border-blue-700" />

            <h2 className="font-semibold mb-3 flex items-center gap-2">
              <Code size={16}/> Tecnologías
            </h2>
            <ul className="text-sm text-blue-100 space-y-1">
              <li>PostgreSQL / SQL (optimización y administración)</li>
              <li>Administración de servidores (Linux / Windows)</li>
              <li>Automatización de tareas y backups</li>
              <li>JavaScript / Python</li>
              <li>Visual Basic</li>
              <li>HTML / CSS</li>
              <li>Validación de conexiones y diagnóstico de sistemas</li>
              <li>SharpReport / generación de reportes</li>
            </ul>

            <hr className="my-6 border-blue-700" />

            <h2 className="font-semibold mb-3 flex items-center gap-2">
              <User size={16}/> Idiomas
            </h2>
            <ul className="text-sm text-blue-100 space-y-1">
              <li>Español (Nativo)</li>
              <li>Kaqchikel (Nativo)</li>
              <li>Inglés (Intermedio)</li>
            </ul>
          </div>

          {/* BOTONES */}
          <div className="mt-6 space-y-2">
            <a
              href="https://github.com/Coroxon"
              target="_blank"
              className="block text-center bg-blue-700 hover:bg-blue-600 py-2 rounded-lg transition"
            >
              Ver GitHub
            </a>

            <button
              onClick={() => window.print()}
              className="w-full bg-white text-blue-900 py-2 rounded-lg hover:bg-gray-200 transition"
            >
              Descargar CV
            </button>
          </div>
        </div>

        {/* MAIN */}
        <div className="md:col-span-2 space-y-6">

          {/* PERFIL */}
          <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-gray-800">
              Perfil Profesional
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Profesional en tecnología con experiencia en soporte técnico avanzado, desarrollo de software
              y administración de sistemas, especializado en entornos productivos donde la estabilidad,
              seguridad y continuidad operativa son críticos.
            </p>

            <p className="text-gray-700 leading-relaxed mt-4">
              Experiencia en diagnóstico y resolución de incidencias complejas, optimización de consultas
              SQL en PostgreSQL y corrección de errores en sistemas empresariales, impactando directamente
              en el rendimiento y confiabilidad de las aplicaciones.
            </p>

            <p className="text-gray-700 leading-relaxed mt-4">
              Con conocimientos en configuración de servidores, automatización de tareas repetitivas,
              implementación de respaldos automáticos y validación de conexiones, permitiendo mejorar
              la eficiencia operativa y reducir riesgos en ambientes productivos.
            </p>
          </div>

          {/* EXPERIENCIA */}
          <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Experiencia Profesional
            </h2>

            <div>
              <h3 className="font-semibold text-gray-800">
                Soporte Técnico y Desarrollo de Software
              </h3>
              <p className="text-gray-500 text-sm mb-2">
                Constructora de Software, S.A. (2022 - Actualidad)
              </p>

              <ul className="list-disc ml-5 text-gray-700 space-y-1">
                <li>Resolución de incidencias críticas en sistemas productivos</li>
                <li>Optimización de consultas SQL mejorando el rendimiento de reportes</li>
                <li>Configuración y administración de servidores (bases de datos y sistema)</li>
                <li>Automatización de tareas repetitivas y procesos operativos</li>
                <li>Implementación de respaldos automáticos (backups)</li>
                <li>Validación de conexiones y diagnóstico de fallos en entornos productivos</li>
                <li>Corrección de errores en código (JavaScript, Visual Basic)</li>
                <li>Generación y ajuste de reportes en SharpReport</li>
              </ul>
            </div>
          </div>

          {/* PROYECTOS */}
          <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Proyectos Destacados
            </h2>

            <div className="space-y-3">
              <div className="p-4 border rounded-lg hover:bg-blue-50 hover:scale-[1.01] transition cursor-pointer">
                <h3 className="font-semibold text-gray-800">
                  Optimización de consultas SQL
                </h3>
                <p className="text-sm text-gray-600">
                  Mejora en rendimiento de reportes empresariales
                </p>
              </div>

              <div className="p-4 border rounded-lg hover:bg-blue-50 hover:scale-[1.01] transition cursor-pointer">
                <h3 className="font-semibold text-gray-800">
                  Corrección de errores en producción
                </h3>
                <p className="text-sm text-gray-600">
                  Resolución de bugs críticos en sistemas reales
                </p>
              </div>
            </div>
          </div>

          {/* EDUCACIÓN */}
          <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">
              Educación
            </h2>
            <p className="text-gray-700">
              Ingeniería en Sistemas (Pensum cerrado – 1 curso pendiente)
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}