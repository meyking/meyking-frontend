import { styled } from "@material-ui/core/styles";
import { Link } from "gatsby";

const styles = {
    display: "inline-block",
    padding: "0.85rem 1.4rem",
    background: "#354f61",
    color: "#fff",
    font: "500 1rem Poppins, sans-serif",
    lineHeight: 1.45,
    border: 0,
    cursor: "pointer",
    textDecoration: "none",
    "&:hover": { background: "#203747" },
    "&:disabled": { cursor: "wait", opacity: 0.7 },
};
export const LinkButton = styled(Link)(styles);
export default styled("button")(styles);
