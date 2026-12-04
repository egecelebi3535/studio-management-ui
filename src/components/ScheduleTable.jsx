export default function ScheduleTable({ rows }) {
    return (
        <table>
            <thead><tr>
                <th>Saat</th><th>Ders</th>
                <th>Salon</th><th>Eğitmen</th>
            </tr></thead>
            <tbody>
                {rows.map((s) => (
                    <tr keys={s.id}>
                        <td>{s.time}</td><td>{s.lesson}</td>
                        <td>{s.room}</td><td>{s.trainer}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
/*
jsx satırını doğrudan döndürür her td veri hücresidir ve sırası başlıkların sırasıyla eşleşmelidir
key için her kayıtta farklı ve zaman içinde aynı kalan id kullanılır bu değer tabloya ayrıca basılmaz */ 
