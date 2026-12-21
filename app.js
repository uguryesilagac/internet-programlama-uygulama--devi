const bana_tikla_btn = document.querySelector(".bana_tikla");
const ana_element_kontrol = document.querySelector(".ana_element");

const still_ayarlari = [
  {
    still_ozelligi: "width",
    still_degeri: "80%",
  },
  {
    still_ozelligi: "height",
    still_degeri: "95vh",
  },
  {
    still_ozelligi: "position",
    still_degeri: "absolute",
  },
  {
    still_ozelligi: "left",
    still_degeri: "10%",
  },
  {
    still_ozelligi: "top",
    still_degeri: "2%",
  },
  {
    still_ozelligi: "backgroundColor",
    still_degeri: "white",
  },
  {
    still_ozelligi: "borderRadius",
    still_degeri: "10px",
  },
  {
    still_ozelligi: "display",
    still_degeri: "flex",
  },
  {
    still_ozelligi: "alignItems",
    still_degeri: "center",
  },
  {
    still_ozelligi: "justifyContent",
    still_degeri: "center",
  },
  {
    still_ozelligi: "flexDirection",
    still_degeri: "column",
  },
  {
    still_ozelligi: "fontSize",
    still_degeri: "2rem",
  },
];

bana_tikla_btn.addEventListener("click", () => {
  if (ana_element_kontrol) {
    document.body.removeChild(ana_element_kontrol);
    return;
  }

  const ana_element = document.createElement("div");
  ana_element.classList.add("ana_element");
  still_ayarlari.forEach((css_ozelligi) => {
    ana_element.style[css_ozelligi.still_ozelligi] = css_ozelligi.still_degeri;
  });
  const hoca_unvani = document.createElement("p");
  hoca_unvani.classList.add("hoca_unvani");
  hoca_unvani.textContent = "Dr. Öğr. Üyesi";
  hoca_unvani.setAttribute("style", "color:#000");
  const hoca_adi = document.createElement("p");
  hoca_adi.classList.add("hoca_adi");
  hoca_adi.textContent = "BURAKHAN ÇUBUKÇU";
  hoca_adi.setAttribute("style", "color:#000");
  const kerim_hoca_not = document.createElement("p");
  kerim_hoca_not.setAttribute("style", "font-size:12px; color:#000");
  kerim_hoca_not.textContent = "( Ama Kerim hocam siz okuyorsanız size de merhaba. Nasılsınız ? )";
  const yok_et = document.createElement("p");
  yok_et.classList.add("yok_et_butonu");
  yok_et.textContent = "X";
  yok_et.setAttribute("title", "KAPAT !!!!");

  yok_et.addEventListener("click", () => {
    document.body.removeChild(ana_element);
  });

  ana_element.appendChild(hoca_unvani);
  hoca_unvani.parentElement.appendChild(hoca_adi);
  ana_element.appendChild(kerim_hoca_not);
  ana_element.appendChild(yok_et);
  document.body.appendChild(ana_element);
});
