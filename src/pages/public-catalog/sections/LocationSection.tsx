import whatsapp from "../../../assets/whatsapp.webp";
import instagram from "../../../assets/instagram.webp";

export default function LocationSection() {
  const whatsappNumber1 = "6282332648151";
  const whatsappNumber2 = "6282131999546";

  return (
    <section
      id="location"
      className="relative flex w-full scroll-mt-0 items-center justify-center overflow-hidden bg-[#F8FBFF] px-5 py-16 sm:px-8 lg:h-screen lg:py-0"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto grid w-full items-center gap-10 lg:w-[95%] lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="font-crimson text-3xl font-bold leading-tight tracking-tight text-[#142943] sm:text-5xl">
              Kunjungi Toko Kami!
            </h2>

            <div className="mt-5 space-y-4 font-jost text-sm leading-7 text-[#53657B] sm:text-base">
              <p>
                Pondok Permata Suci, Jl. Permata Raya No.88 C, Suci, Kec.
                Manyar, Kabupaten Gresik, Jawa Timur 61151
              </p>

              <p>08.00 - 20.00 WIB</p>

              <p>Hubungi kami untuk informasi lebih lanjut.</p>

              <div className="flex flex-col items-center gap-3 lg:items-start">
                <a
                  href={`https://wa.me/${whatsappNumber1}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-medium text-[#0752BD] transition-colors hover:text-[#142943] hover:underline"
                >
                  <img
                    src={whatsapp}
                    alt="WhatsApp"
                    className="h-6 w-6 shrink-0 object-contain"
                  />

                  <span>+{whatsappNumber1}</span>
                </a>

                <a
                  href={`https://wa.me/${whatsappNumber2}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-medium text-[#0752BD] transition-colors hover:text-[#142943] hover:underline"
                >
                  <img
                    src={whatsapp}
                    alt="WhatsApp"
                    className="h-6 w-6 shrink-0 object-contain"
                  />

                  <span>+{whatsappNumber2}</span>
                </a>

                <a
                  href="https://www.instagram.com/rumah_jajanan_beku_aisha/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-medium text-[#0752BD] transition-colors hover:text-[#142943] hover:underline"
                >
                  <img
                    src={instagram}
                    alt="Instagram"
                    className="h-6 w-6 shrink-0 object-contain"
                  />

                  <span>@rumah_jajanan_beku_aisha</span>
                </a>
              </div>
            </div>
          </div>

          <div className="w-full overflow-hidden bg-transparent">
            <iframe
              title="Lokasi Rumah Jajanan Beku Aisha"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4479.4319163707305!2d112.59721189999999!3d-7.1482452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e77fe370000003f%3A0x98abd36922b2af36!2sRumah%20Jajanan%20Beku%20Aisha!5e0!3m2!1sid!2sid!4v1796871262648!5m2!1sid!2sid"
              width="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block h-80 w-full sm:h-100 lg:h-110"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
