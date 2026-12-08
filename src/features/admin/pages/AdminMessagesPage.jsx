import { useEffect, useState } from "react";
import { listContactMessages } from "../../../services/contact.service.js";
import AdminContactList from "../components/AdminContactList.jsx";

const PAGE_SIZE = 20;

export default function AdminMessagesPage() {
  const [data, setData] = useState({
    content: [],
    page: 0,
    size: PAGE_SIZE,
    totalElements: 0,
    totalPages: 0,
  });
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    listContactMessages({ page, size: PAGE_SIZE, signal: controller.signal })
      .then((result) => {
        if (active) setData(result);
      })
      .catch((reason) => {
        if (!active || reason?.code === "ABORTED") return;
        setError(reason?.message || "No se pudieron cargar los mensajes.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [page, requestKey]);

  const retry = () => {
    setLoading(true);
    setError("");
    setRequestKey((key) => key + 1);
  };

  const changePage = (nextPage) => {
    setLoading(true);
    setError("");
    setPage(nextPage);
  };

  return (
    <div className="container">
      <div className="admin-page-heading">
        <div>
          <span className="section-eyebrow">Mensajes</span>
          <h1>Bandeja de entrada</h1>
          <p>
            Revisa las consultas enviadas desde el formulario público. Esta
            bandeja es de solo lectura.
          </p>
        </div>
      </div>

      <div className="card admin-card">
        <div className="card-body">
          <div className="admin-card-heading">
            <div>
              <span className="section-eyebrow">Contacto</span>
              <h2>Mensajes recibidos</h2>
            </div>
            <span className="badge text-bg-secondary">Solo lectura</span>
          </div>

          <AdminContactList
            data={data}
            loading={loading}
            error={error}
            onRetry={retry}
            onPageChange={changePage}
          />
        </div>
      </div>
    </div>
  );
}
