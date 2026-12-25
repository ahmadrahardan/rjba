import logo from "../../../assets/logo_png.png";
import halal from "../../../assets/halal.png";

export default function Footer() {
  return (
    <footer className="w-full bg-linear-to-br from-[#0e3b7e] via-[#0b4a9b] to-[#0752bd] px-5 py-12 text-white sm:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto w-full lg:w-[95%]">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
            <div className="flex items-start">
              <img
                src={logo}
                alt="Rumah Jajanan Beku Aisha"
                className="h-auto w-48 select-none object-contain sm:w-56 lg:w-64"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 font-jost sm:grid-cols-[auto_1fr_auto] lg:gap-12">
              <div>
                <h4 className="mb-4 text-base font-extrabold">Navigasi</h4>

                <div className="flex flex-col gap-3 text-sm text-blue-100">
                  <a
                    href="#home"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Beranda
                  </a>

                  <a
                    href="#about"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Tentang Kami
                  </a>

                  <a
                    href="#catalogue"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Katalog Produk
                  </a>

                  <a
                    href="#location"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Lokasi
                  </a>
                </div>
              </div>

              <div>
                <h4 className="mb-4 text-base font-extrabold">Kontak Kami</h4>

                <div className="flex flex-col gap-3 text-sm text-blue-100">
                  {["6282332648151", "6282131999546"].map((number) => (
                    <a
                      key={number}
                      href={`https://wa.me/${number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 transition-colors duration-300 hover:text-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5 shrink-0"
                        aria-hidden="true"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.479-1.761-1.652-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.009-.371-.011-.57-.011-.198 0-.52.074-.792.371-.273.298-1.04 1.016-1.04 2.479s1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.377l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.889-9.884a9.82 9.82 0 016.988 2.898 9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.883-9.887 9.883M20.464 3.488A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>

                      <span>+{number}</span>
                    </a>
                  ))}

                  <a
                    href="https://www.instagram.com/rumah_jajanan_beku_aisha/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 transition-colors duration-300 hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />

                      <circle cx="12" cy="12" r="4" />

                      <circle
                        cx="17.5"
                        cy="6.5"
                        r="1"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>

                    <span className="break-all">rumah_jajanan_beku_aisha</span>
                  </a>

                  <a
                    href="https://www.facebook.com/USERNAME_FACEBOOK"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 transition-colors duration-300 hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.972h-1.513c-1.49 0-1.956.931-1.956 1.887v2.262h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
                    </svg>

                    <span>Rumah Jajanan Beku Aisha</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start justify-start sm:justify-end">
                <img
                  src={halal}
                  alt="Halal Indonesia"
                  className="h-auto w-12 select-none object-contain sm:w-12 lg:w-20"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 font-jost text-xs text-blue-200">
            <span>© {new Date().getFullYear()} Rumah Jajanan Beku Aisha</span>

            <span>Made by Rahardan</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
