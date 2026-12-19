import { Camera, Code2, Heart, Scissors, Trophy } from 'lucide-react';

const hobbies = [
  {
    icon: Camera,
    title: 'Фотография',
    description:
      'Люблю ловить и сохранять красивые моменты: свет, композицию и эмоции в каждом кадре.',
    image:
      'https://images.pexels.com/photos/8995/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Руки держат фотоаппарат',
  },
  {
    icon: Code2,
    title: 'Программирование',
    description:
      'Мне нравится создавать что-то новое с помощью кода и разбираться в технологиях.',
    image:
      'https://images.pexels.com/photos/34804000/pexels-photo-34804000.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Ноутбук с кодом на деревянном столе',
  },
  {
    icon: Scissors,
    title: 'Рукоделие',
    description:
      'Вяжу и создаю вещи своими руками — это приносит спокойствие и радость творчества.',
    image:
      'https://images.pexels.com/photos/39326745/pexels-photo-39326745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Тёплый проект вязания с шерстяной пряжей в корзине',
  },
  {
    icon: Trophy,
    title: 'Волейбол',
    description:
      'Играю в волейбол — энергия, командный дух и отличное настроение после каждой игры.',
    image:
      'https://images.pexels.com/photos/10350342/pexels-photo-10350342.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Волейбольный мяч в руках',
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf7f2] via-[#f5f0e8] to-[#efe7db] text-[#3a3226]">
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <header className="text-center mb-20 animate-fade-up">
          <div className="w-28 h-28 md:w-36 md:h-36 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#c8956c] to-[#a97b55] flex items-center justify-center shadow-lg">
            <span className="text-4xl md:text-5xl font-serif text-white font-medium">
              СВ
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-semibold tracking-tight mb-4">
            Светлана
          </h1>
          <p className="text-lg md:text-xl text-[#6b5d4d] max-w-2xl mx-auto leading-relaxed">
            Привет! Рада видеть вас на моей странице. Здесь собраны вещи,
            которые меня вдохновляют и делают мою жизнь ярче.
          </p>
          <div className="flex items-center justify-center gap-2 mt-8 text-[#a97b55]">
            <Heart className="w-5 h-5 fill-current" />
            <span className="text-sm tracking-wide uppercase">
              Мои увлечения
            </span>
            <Heart className="w-5 h-5 fill-current" />
          </div>
        </header>

        <main>
          <div className="grid gap-8 sm:grid-cols-2">
            {hobbies.map((hobby, index) => (
              <article
                key={hobby.title}
                className={`group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-up ${
                  index === 0
                    ? ''
                    : index === 1
                      ? 'delay-100'
                      : index === 2
                        ? 'delay-200'
                        : 'delay-300'
                }`}
              >
                <div className="overflow-hidden aspect-[16/10]">
                  <img
                    src={hobby.image}
                    alt={hobby.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-full bg-[#f0e6d8] flex items-center justify-center text-[#a97b55]">
                      <hobby.icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl md:text-2xl font-serif font-semibold">
                      {hobby.title}
                    </h2>
                  </div>
                  <p className="text-[#6b5d4d] leading-relaxed">
                    {hobby.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </main>

        <footer className="text-center mt-20 text-[#6b5d4d] animate-fade-up delay-300">
          <div className="w-16 h-px bg-[#c8956c] mx-auto mb-6"></div>
          <p className="text-sm">
            Спасибо, что заглянули! Всегда открыта к новым знакомствам и
            вдохновению.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
