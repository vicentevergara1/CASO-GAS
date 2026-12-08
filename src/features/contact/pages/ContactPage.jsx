import InfoPage from "../../store/pages/InfoPage.jsx";
import ContactForm from "../components/ContactForm.jsx";

export default function ContactPage() {
  return (
    <InfoPage
      eyebrow="Contacto"
      title="Hablemos"
      lead="Cuéntanos qué necesitas y te orientamos."
    >
      <p className="text-secondary">
        Completa el formulario y guardaremos tu consulta para que el equipo la
        revise.
      </p>
      <ContactForm />
    </InfoPage>
  );
}
