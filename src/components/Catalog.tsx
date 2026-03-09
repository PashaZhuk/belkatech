const SUBJECTS = [
  {
    id: 1,
    name: 'Подготовка к ЕГЭ',
    price: 'от 1500 ₽/час',
    description: 'Интенсивная программа для сдачи экзамена на 90+ баллов. Разбор сложных задач и пробные варианты.',
  },
  {
    id: 2,
    name: 'ОГЭ (9 класс)',
    price: 'от 1200 ₽/час',
    description: 'Устранение пробелов в знаниях, отработка экзаменационных модулей и уверенность на экзамене.',
  },
  {
    id: 3,
    name: 'Олимпиадная математика',
    price: 'от 2000 ₽/час',
    description: 'Развитие нестандартного мышления, решение задач повышенной сложности и подготовка к турнирам.',
  }
];

export const Catalog = () => {
  return (
    <section id="catalog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-slate-900 tracking-tighter text-center uppercase">Направления</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SUBJECTS.map((item) => (
            <div key={item.id} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-blue-200 transition-all">
              <h3 className="text-2xl font-black mb-3 text-slate-900">{item.name}</h3>
              <div className="text-blue-600 font-bold mb-4">{item.price}</div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};