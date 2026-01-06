import { c as create_ssr_component, k as add_attribute } from "../../../chunks/index.js";
import { b as banner1, a as banner2, c as bannerFull } from "../../../chunks/contact-banner.js";
const phone = "/_app/immutable/assets/phone-59fc09f4.svg";
const email = "/_app/immutable/assets/email-e34c11c9.svg";
const video = "/_app/immutable/assets/video-f9f88f42.svg";
const location = "/_app/immutable/assets/location-d24d42a7.svg";
const _page_svelte_svelte_type_style_lang = "";
const css = {
  code: "#contact.svelte-m66q2x.svelte-m66q2x.svelte-m66q2x.svelte-m66q2x{background-color:white}#contact.svelte-m66q2x .icons.svelte-m66q2x.svelte-m66q2x.svelte-m66q2x{display:grid;grid-template-columns:repeat(2, 1fr);gap:2rem;padding:3rem 1rem;max-width:76rem;margin:0 auto}@media(max-width: 768px){#contact.svelte-m66q2x .icons.svelte-m66q2x.svelte-m66q2x.svelte-m66q2x{grid-template-columns:1fr;gap:2.5rem;padding:2rem 1rem}}#contact.svelte-m66q2x .icons.svelte-m66q2x>div.svelte-m66q2x.svelte-m66q2x{display:flex;flex-direction:column;align-items:center;text-align:center;padding:1.5rem}#contact.svelte-m66q2x .icons.svelte-m66q2x>div.svelte-m66q2x>img.svelte-m66q2x{width:48px;height:48px;margin-bottom:1rem;opacity:0.8}#contact.svelte-m66q2x .icons.svelte-m66q2x>div.svelte-m66q2x>h5.svelte-m66q2x{margin:0 0 0.75rem 0;font-size:1.25rem;font-weight:600;color:#282e3c}#contact.svelte-m66q2x .icons.svelte-m66q2x>div.svelte-m66q2x>p.svelte-m66q2x{margin:0.5rem 0;color:#555;line-height:1.6;font-size:0.95rem}#contact.svelte-m66q2x .icons.svelte-m66q2x>div.svelte-m66q2x>a.svelte-m66q2x{color:#282e3c;text-decoration:underline;font-weight:500;transition:color 0.2s ease}#contact.svelte-m66q2x .icons.svelte-m66q2x>div.svelte-m66q2x>a.svelte-m66q2x:hover{color:#484c5a}",
  map: null
};
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  $$result.css.add(css);
  return `<section id="${"contact"}" class="${"svelte-m66q2x"}"><div class="${"hero"}"><picture><source type="${"image/webp"}"${add_attribute("srcset", banner1, 0)} media="${"(max-width: 1200px)"}">
      <source type="${"image/webp"}"${add_attribute("srcset", banner2, 0)} media="${"(min-resolution: 50dpi)"}">
      <source type="${"image/webp"}"${add_attribute("srcset", banner1, 0)}>

      <img${add_attribute("src", bannerFull, 0)} alt="${"A work station with coffee"}"></picture>
    <h1 class="${"mdc-typography--headline4"}">Contact Us</h1></div>

  <div class="${"gutters icons svelte-m66q2x"}"><div class="${"svelte-m66q2x"}"><img${add_attribute("src", phone, 0)} alt="${"phone"}" class="${"svelte-m66q2x"}">
      <h5 class="${"svelte-m66q2x"}">Phone</h5>
      <p class="${"svelte-m66q2x"}">Talk to our experienced lawyers</p>
      <p class="${"svelte-m66q2x"}">(02) 8378 7698</p></div>
    <div class="${"svelte-m66q2x"}"><img${add_attribute("src", email, 0)} alt="${"email"}" class="${"svelte-m66q2x"}">
      <h5 class="${"svelte-m66q2x"}">Email</h5>
      <p class="${"svelte-m66q2x"}">Email us to book an appointment</p>
      <a href="${"mailto:Jr@randallandassoc.com"}" class="${"svelte-m66q2x"}">Jr@randallandassoc.com</a></div>
    <div class="${"svelte-m66q2x"}"><img${add_attribute("src", location, 0)} alt="${"location"}" class="${"svelte-m66q2x"}">
      <h5 class="${"svelte-m66q2x"}">Visit Us</h5>
      <p class="${"svelte-m66q2x"}">Suite 209/229 Macquarie st,<br> Sydney NSW 2000</p>
      <p class="${"svelte-m66q2x"}">(By appointment only)</p></div>
    <div class="${"svelte-m66q2x"}"><img${add_attribute("src", video, 0)} alt="${"video"}" class="${"svelte-m66q2x"}">
      <h5 class="${"svelte-m66q2x"}">Video Consultation</h5>
      <p class="${"svelte-m66q2x"}">We are pleased to offer video consultations for our clients. Please
        complete the form above or call us to arrange an online meeting.
      </p></div></div>
</section>`;
});
export {
  Page as default
};
