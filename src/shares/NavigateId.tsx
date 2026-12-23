import { useNavigate } from "react-router-dom";

export const NavigateId = ({ url, value }: { url: string; value?: React.ReactNode }) => {
  const navigate = useNavigate();

  return (
    <span className="nav-link" onClick={() => navigate(url)} style={{textDecoration: "underline"}}>
      {value}
    </span>
  );
};
