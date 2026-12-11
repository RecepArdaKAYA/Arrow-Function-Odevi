const dolarHesapla = (tl, kur) => tl / kur;

const dovizCalistir = () => {
    const para = Number(document.getElementById("tlMiktari").value);
    const kur = Number(document.getElementById("dolarKuru").value);

    if (kur <= 0) {
        document.getElementById("dovizSonuc").textContent = "Lütfen geçerli bir dolar kuru giriniz.";
        return;
    }

    const sonuc = dolarHesapla(para, kur);

    document.getElementById("dovizSonuc").textContent = 
        `Para: ${para} TL\n` +
        `Dolar kuru: ${kur} TL\n` +
        `Sonuç: ${sonuc} Dolar`;
};

const kdvliFiyatHesapla = (fiyat, oran) => fiyat + (fiyat * oran / 100);

const kdvCalistir = () => {
    const fiyat = Number(document.getElementById("urunFiyati").value);
    const oran = Number(document.getElementById("kdvOrani").value);

    const kdvDahil = kdvliFiyatHesapla(fiyat, oran);

    document.getElementById("kdvSonuc").textContent = 
        `Ürün fiyatı: ${fiyat} TL\n` +
        `KDV oranı: %${oran}\n` +
        `KDV dahil fiyat: ${kdvDahil} TL`;
};

const indirimHesapla = (fiyat, oran) => {
    const indirimMiktari = fiyat * (oran / 100);
    const odenecekTutar = fiyat - indirimMiktari;
    return { indirimMiktari, odenecekTutar };
};

const indirimCalistir = () => {
    const fiyat = Number(document.getElementById("indirimUrunFiyati").value);
    const oran = Number(document.getElementById("indirimOrani").value);

    const sonuc = indirimHesapla(fiyat, oran);

    document.getElementById("indirimSonuc").textContent = 
        `Ürün fiyatı: ${fiyat} TL\n` +
        `İndirim oranı: %${oran}\n` +
        `İndirim miktarı: ${sonuc.indirimMiktari} TL\n` +
        `Ödenecek tutar: ${sonuc.odenecekTutar} TL`;
};

const yakitMaliyetiHesapla = (mesafe, tuketim, litreFiyati) => {
    const yakitIhtiyaci = (mesafe / 100) * tuketim;
    const toplamMaliyet = yakitIhtiyaci * litreFiyati;
    return { yakitIhtiyaci, toplamMaliyet };
};

const yakitCalistir = () => {
    const mesafe = Number(document.getElementById("mesafe").value);
    const tuketim = Number(document.getElementById("tuketim").value);
    const litreFiyati = Number(document.getElementById("yakitFiyati").value);

    const sonuc = yakitMaliyetiHesapla(mesafe, tuketim, litreFiyati);

    document.getElementById("yakitSonuc").textContent = 
        `Mesafe: ${mesafe} km\n` +
        `Tüketim: ${tuketim} litre / 100 km\n` +
        `Yakıt fiyatı: ${litreFiyati} TL\n` +
        `Yakıt ihtiyacı: ${sonuc.yakitIhtiyaci} litre\n` +
        `Toplam maliyet: ${sonuc.toplamMaliyet} TL`;
};

const faturaHesapla = (kwh, birimFiyat) => kwh * birimFiyat;

const elektrikCalistir = () => {
    const kwh = Number(document.getElementById("elektrikKwh").value);
    const birimFiyat = Number(document.getElementById("elektrikBirimFiyat").value);

    const toplamFatura = faturaHesapla(kwh, birimFiyat);
    const durumMesaji = kwh > 250 ? "Yüksek elektrik tüketimi!" : "Elektrik tüketiminiz normal.";

    document.getElementById("elektrikSonuc").textContent = 
        `Tüketim: ${kwh} kWh\n` +
        `Toplam Fatura: ${toplamFatura} TL\n` +
        `Durum: ${durumMesaji}`;
};

const kargoHesapla = (sepetTutari) => {
    if (sepetTutari >= 1000) return 0;
    if (sepetTutari >= 500) return 50;
    return 100;
};

const kargoCalistir = () => {
    const sepet = Number(document.getElementById("sepetTutari").value);
    const kargoUcreti = kargoHesapla(sepet);
    const toplamTutar = sepet + kargoUcreti;

    document.getElementById("kargoSonuc").textContent = 
        `Sepet tutarı: ${sepet} TL\n` +
        `Kargo ücreti: ${kargoUcreti === 0 ? "Ücretsiz (0 TL)" : kargoUcreti + " TL"}\n` +
        `Kargo dahil toplam tutar: ${toplamTutar} TL`;
};

const otoparkUcretiHesapla = (saat) => {
    if (saat <= 2) return 50;
    if (saat <= 5) return 100;
    if (saat <= 10) return 150;
    return 200;
};

const otoparkCalistir = () => {
    const saat = Number(document.getElementById("otoparkSaati").value);

    if (saat < 0) {
        document.getElementById("otoparkSonuc").textContent = "Lütfen geçerli bir saat giriniz.";
        return;
    }

    const ucret = otoparkUcretiHesapla(saat);

    document.getElementById("otoparkSonuc").textContent = 
        `Kalınan süre: ${saat} saat\n` +
        `Ödenecek tutar: ${ucret} TL`;
};

const kalanInternetHesapla = (paket, kullanilan) => paket - kullanilan;

const kullanimDurumuBelirle = (paket, kullanilan) => {
    const yuzde = (kullanilan / paket) * 100;
    if (yuzde < 80) return "İnternet kullanımınız normal.";
    if (yuzde < 100) return "Paketiniz bitmek üzere.";
    return "İnternet paketiniz tükendi.";
};

const internetCalistir = () => {
    const paket = Number(document.getElementById("toplamPaket").value);
    const kullanilan = Number(document.getElementById("kullanilanPaket").value);

    if (paket <= 0) {
        document.getElementById("internetSonuc").textContent = "Lütfen geçerli bir paket miktarı giriniz.";
        return;
    }

    const kalan = kalanInternetHesapla(paket, kullanilan);
    const mesaj = kullanimDurumuBelirle(paket, kullanilan);

    document.getElementById("internetSonuc").textContent = 
        `Kalan internet: ${kalan < 0 ? 0 : kalan} GB\n` +
        `Durum: ${mesaj}`;
};

const taksiUcretiHesapla = (mesafe) => {
    const tutar = 40 + (mesafe * 25);
    return tutar < 120 ? 120 : tutar;
};

const taksiCalistir = () => {
    const mesafe = Number(document.getElementById("taksiMesafe").value);
    const ucret = taksiUcretiHesapla(mesafe);

    document.getElementById("taksiSonuc").textContent = 
        `Gidilen mesafe: ${mesafe} km\n` +
        `Hesaplanan ücret: ${ucret} TL`;
};

const bahsisHesapla = (hesap, oran) => hesap * (oran / 100);
const toplamHesapBul = (hesap, bahsis) => hesap + bahsis;
const kisiBasiHesapla = (toplam, kisi) => toplam / kisi;

const restoranCalistir = () => {
    const hesap = Number(document.getElementById("hesapTutari").value);
    const oran = Number(document.getElementById("bahsisOrani").value);
    const kisi = Number(document.getElementById("kisiSayisi").value);

    if (kisi <= 0) {
        document.getElementById("restoranSonuc").textContent = "Hata: Kişi sayısı 0 veya negatif olamaz!";
        return;
    }

    const bahsisMiktari = bahsisHesapla(hesap, oran);
    const toplamHesap = toplamHesapBul(hesap, bahsisMiktari);
    const kisiBasiTutar = kisiBasiHesapla(toplamHesap, kisi);

    document.getElementById("restoranSonuc").textContent = 
        `Hesap: ${hesap} TL\n` +
        `Bahşiş: %${oran}\n` +
        `Kişi sayısı: ${kisi}\n` +
        `Bahşiş tutarı: ${bahsisMiktari} TL\n` +
        `Toplam hesap: ${toplamHesap} TL\n` +
        `Kişi başına: ${kisiBasiTutar} TL`;
};