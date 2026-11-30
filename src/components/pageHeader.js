import React from "react";
import "../styles/page-header.css";

function PageHeader({ title, subtitle }) {
  return (
    <div className="page-header">
      <div className="page-header__bg" aria-hidden="true" />
      <h1 className="page-header__title">{title}</h1>
      {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
    </div>
  );
}

export default PageHeader;