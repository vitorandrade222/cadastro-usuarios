
import PropTypes from "prop-types";
import { Button } from "./styles";

function DefaultButton({ children, theme, ...props }) {
  // Type Script => Java Script com Tipagem

  return (
    <Button {...props} theme={theme}>{" "}{children}{" "}</Button>
  );
}

DefaultButton.propTypes = {
  children: PropTypes.node.isRequired,
  theme: PropTypes.string,
};

export default DefaultButton;
