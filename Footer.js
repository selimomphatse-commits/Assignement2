import React from "react";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-light text-center py-3 mt-5">
      <p className="mb-0">&copy; {new Date().getFullYear()} LUCT Reporting System</p>
    </footer>
  );
};

export default Footer;
