export const Hero = () => {
  return (
    <section className="relative pt-32 pb-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 uppercase tracking-tighter mb-6">
          Математика — <br/><span className="text-blue-600">это просто.</span>
        </h1>
        <p className="text-slate-600 text-lg md:text-2xl mb-10 max-w-2xl mx-auto font-light">
          Профессиональная подготовка к ЕГЭ, ОГЭ и олимпиадам. Индивидуальный подход и понятная методика, которая дает результат.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-xl font-black transition-all shadow-lg shadow-blue-600/20 text-center uppercase">
            Записаться на урок
          </a>
        </div>
      </div>
    </section>
  );
};