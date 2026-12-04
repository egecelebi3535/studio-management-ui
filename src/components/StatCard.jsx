export default function StatCard({
    label,value
}) {
    return (
        <article>
            <strong>{value}</strong>
            <p>{label}</p>
        </article>
    );
}

/*
Fonksiyon parametresindeki süsülü parantezler prop nesnesinden label,value değerlerini alır return içerisineki
süslü parantezlerin içi farklıdır JavaScript değerini jsx içerisine yerleştirir Value Sözcüğünü parantezsiz yazarsak ekranda sayı yerine Value Metni görünür
article kartın kapsayıcısı strong sayının p ise açıklamanın bulunduğu html tagıdır bir önceki kartımızda özel class adları varsa
*/