import { useParams } from "react-router-dom";
import AdminPage from "../AdminPage.jsx";

export default function AdminProductsPage(props) {
  const { id } = useParams();
  return (
    <AdminPage key={id ?? "nuevo"} {...props} initialEditId={id ?? null} />
  );
}
