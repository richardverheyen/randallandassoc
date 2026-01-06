<script>
  import banner2 from "$lib/images/contact-banner2.webp";
  import banner1 from "$lib/images/contact-banner1.webp";
  import bannerFull from "$lib/images/contact-banner.jpg";

  import phone from "$lib/phone.svg";
  import email from "$lib/email.svg";
  import video from "$lib/video.svg";
  import location from "$lib/location.svg";

</script>

<section id="contact">
  <div class="hero">
    <picture>
      <source type="image/webp" srcset={banner1} media="(max-width: 1200px)" />
      <source
        type="image/webp"
        srcset={banner2}
        media="(min-resolution: 50dpi)"
      />
      <source type="image/webp" srcset={banner1} />

      <img src={bannerFull} alt="A work station with coffee" />
    </picture>
    <h1 class="mdc-typography--headline4">Contact Us</h1>
  </div>

  <div class="gutters icons">
    <div>
      <img src={phone} alt="phone" />
      <h5>Phone</h5>
      <p>Talk to our experienced lawyers</p>
      <p>(02) 8378 7698</p>
    </div>
    <div>
      <img src={email} alt="email" />
      <h5>Email</h5>
      <p>Email us to book an appointment</p>
      <a href="mailto:Jr@randallandassoc.com">Jr@randallandassoc.com</a>
    </div>
    <div>
      <img src={location} alt="location" />
      <h5>Visit Us</h5>
      <p>Suite 209/229 Macquarie st,<br /> Sydney NSW 2000</p>
      <p>(By appointment only)</p>
    </div>
    <div>
      <img src={video} alt="video" />
      <h5>Video Consultation</h5>
      <p>
        We are pleased to offer video consultations for our clients. Please
        complete the form above or call us to arrange an online meeting.
      </p>
    </div>
  </div>
</section>

<style lang="scss">
  #contact {
    background-color: white;

    ul {
        padding: 2em;
        margin: auto;

        max-width: 600px;
        > li {
          list-style-type: none;
          padding-left: 10px;
          margin-bottom: 2em;
        }
      }

    .icons {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
      padding: 3rem 1rem;
      max-width: 76rem;
      margin: 0 auto;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: 2.5rem;
        padding: 2rem 1rem;
      }

      > div {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 1.5rem;

        > img {
          width: 48px;
          height: 48px;
          margin-bottom: 1rem;
          opacity: 0.8;
        }

        > h5 {
          margin: 0 0 0.75rem 0;
          font-size: 1.25rem;
          font-weight: 600;
          color: #282e3c;
        }

        > p {
          margin: 0.5rem 0;
          color: #555;
          line-height: 1.6;
          font-size: 0.95rem;
        }

        > a {
          color: #282e3c;
          text-decoration: underline;
          font-weight: 500;
          transition: color 0.2s ease;

          &:hover {
            color: #484c5a;
          }
        }
      }
    }
  }
</style>
