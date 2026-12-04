import LoginSection from "../../auth/LoginSection.jsx";

export default function AccountPage({ mode = "login" }) {
  return <LoginSection initialMode={mode} />;
}
