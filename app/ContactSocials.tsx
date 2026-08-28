import styles from "./ContactSocials.module.css";

const channels = [
  { id: "telegram", label: "Написать в Telegram", href: "https://t.me/alexandercheprasov" },
  { id: "vk", label: "Написать во ВКонтакте", href: "https://vk.ru/alexandercheprasov" },
  { id: "max", label: "Написать в MAX", href: "https://max.ru/join/IC8Q7kSI5InsvEi-QY20Qb1FZEsz1iD4vw5AnrPxeV8" },
] as const;

function Icon({ name }: { name: (typeof channels)[number]["id"] }) {
  if (name === "telegram") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.85 3.24 18.67 20.1c-.24 1.19-.86 1.48-1.75.92l-4.84-3.57-2.34 2.25c-.26.26-.48.48-.98.48l.35-4.93 8.98-8.11c.39-.35-.08-.55-.6-.2L6.39 13.92 1.62 12.43c-1.04-.33-1.06-1.04.22-1.54L20.5 3.7c.86-.32 1.62.2 1.35 1.54Z" /></svg>;
  if (name === "vk") return <svg viewBox="0 0 24 24" aria-hidden="true"><path transform="translate(-1.5 -0.55)" d="M3 6.1c.16 8.1 4.22 12.95 11.35 12.95h.4v-4.64c2.61.26 4.58 2.17 5.38 4.64H24c-1.02-3.71-3.7-5.77-5.37-6.56 1.67-.97 4.03-3.33 4.59-6.39h-3.43c-.73 2.49-2.91 4.85-5.04 5.06V6.1h-3.44v8.86C9.15 14.42 6.42 11.79 6.3 6.1H3Z" /></svg>;
  return <svg viewBox="0 0 720 720" aria-hidden="true"><path d="M350.4 9.6C141.8 20.5 4.1 184.1 12.8 390.4c3.8 90.3 40.1 168 48.7 253.7 2.2 22.2-4.2 49.6 21.4 59.3 31.5 11.9 79.8-8.1 106.2-26.4 9-6.1 17.6-13.2 24.2-22 27.3 18.1 53.2 35.6 85.7 43.4 143.1 34.3 299.9-44.2 369.6-170.3C799.6 291.2 622.5-4.6 350.4 9.6ZM269.4 504c-11.3 8.8-22.2 20.8-34.7 27.7-18.1 9.7-23.7-.4-30.5-16.4-21.4-50.9-24-137.6-11.5-190.9 16.8-72.5 72.9-136.3 150-143.1 78-6.9 150.4 32.7 183.1 104.2 72.4 159.1-112.9 316.2-256.4 218.6Z" /></svg>;
}

export default function ContactSocials() {
  return (
    <div className={styles.socials} aria-label="Другие способы связи">
      {channels.map((channel) => (
        <a key={channel.id} className={`${styles.social} ${styles[channel.id]}`} href={channel.href} target="_blank" rel="noopener noreferrer" aria-label={channel.label} title={channel.label}>
          <Icon name={channel.id} />
        </a>
      ))}
    </div>
  );
}
