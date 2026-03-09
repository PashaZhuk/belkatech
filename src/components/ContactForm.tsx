export const ContactForm = () => {
  return (
    <section id="contact" className="py-24 bg-blue-600">
      <div className="max-w-xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-black mb-4 text-white uppercase">Записаться на занятие</h2>
        <p className="text-blue-100 mb-10 text-lg">
          Оставьте свои данные, и мы свяжемся с вами для согласования времени пробного урока.
        </p>
        <form className="space-y-4">
          <input type="text" placeholder="Ваше имя" className="w-full px-6 py-4 rounded-xl outline-none" />
          <input type="text" placeholder="Класс / Цель подготовки" className="w-full px-6 py-4 rounded-xl outline-none" />
          <input type="tel" placeholder="Ваш телефон" className="w-full px-6 py-4 rounded-xl outline-none" />
          <button className="w-full bg-slate-900 text-white py-5 rounded-xl font-black hover:bg-slate-800 transition-all uppercase">
            Отправить заявку
          </button>
        </form>
      </div>
    </section>
  );
};