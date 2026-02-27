import SectionCard from './components/SectionCard';
import StatCard from './components/StatCard';

const quickStats = [
  { title: 'MCP сервисы online', value: '12 / 14', change: '+2 за сутки', trend: 'up' },
  { title: 'Активные n8n workflow', value: '9', change: '100% uptime', trend: 'up' },
  { title: 'Точность RAG ответов', value: '93%', change: '+4% неделя', trend: 'up' },
  { title: 'Критичные алерты', value: '1', change: 'проверить вручную', trend: 'down' },
];

const domains = [
  {
    title: 'Финансы',
    subtitle: 'Контроль бюджета, расходов и инвестиционных сигналов',
    items: [
      { label: 'Месячный бюджет', value: '74% использовано' },
      { label: 'Свободный кэш', value: '$3,420' },
      { label: 'Новые транзакции', value: '18' },
    ],
  },
  {
    title: 'Спорт и здоровье',
    subtitle: 'Тренировки, восстановление и биометрики',
    items: [
      { label: 'Тренировки/неделя', value: '4 / 5' },
      { label: 'Сон (средний)', value: '7ч 21м' },
      { label: 'Пульс в покое', value: '58 bpm' },
    ],
  },
  {
    title: 'Работа и дела',
    subtitle: 'Задачи, встречи и автоматизация рутины',
    items: [
      { label: 'Задачи на сегодня', value: '11' },
      { label: 'Встречи', value: '3' },
      { label: 'Авто-отчёты', value: '2 отправлено' },
    ],
  },
  {
    title: 'Обучение и планы',
    subtitle: 'Roadmap, цели и долгосрочные инициативы',
    items: [
      { label: 'Учебные блоки', value: '2 завершено' },
      { label: 'Цель квартала', value: '67% прогресс' },
      { label: 'Новые инсайты', value: '5 заметок' },
    ],
  },
];

const timeline = [
  '08:00 — Агент синхронизировал банковские API через MCP.',
  '10:30 — n8n workflow построил план тренировок на неделю.',
  '13:00 — RAG собрал краткий отчёт по задачам и дедлайнам.',
  '15:45 — ИИ модель подсветила финансовый риск в подписках.',
];

export default function Page() {
  return (
    <main className="dashboard">
      <div className="glow glow-left" />
      <div className="glow glow-right" />

      <header className="hero card">
        <div>
          <p className="eyebrow">n8n Agent Command Center</p>
          <h1>JARVIS-подобная панель управления</h1>
          <p className="lead">
            Единый центр для управления финансами, спортом, делами, работой, обучением и планами.
            Агент подключён к сервисам через MCP, использует ИИ-модель и RAG для принятия решений.
          </p>
        </div>
        <button type="button">Запустить экстренный сценарий</button>
      </header>

      <section className="stats-grid">
        {quickStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <section className="domains-grid">
        {domains.map((domain) => (
          <SectionCard key={domain.title} {...domain} />
        ))}
      </section>

      <section className="card timeline">
        <h3>Лента активности агента</h3>
        <ul>
          {timeline.map((event) => (
            <li key={event}>{event}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
