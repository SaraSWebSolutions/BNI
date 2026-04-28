import { useNavigate } from "react-router-dom";

export default function BackButton({ title }) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-3 mb-4">

      <button
        onClick={() => navigate(-1)}
        className="bg-gray-200 p-2 rounded-full active:scale-95"
      >
        ←
      </button>

      {title && (
        <h2 className="text-lg font-semibold text-primary">
          {title}
        </h2>
      )}

    </div>
  );
}