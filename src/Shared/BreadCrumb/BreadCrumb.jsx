import React from "react";

const BreadCrumb = () => {
  return (
    <>
      <nav class="mb-3" aria-label="breadcrumb">
        <ol class="breadcrumb mb-0">
          <li class="breadcrumb-item">
            <a href="#!">Page 1</a>
          </li>
          <li class="breadcrumb-item">
            <a href="#!">Page 2</a>
          </li>
          <li class="breadcrumb-item active">Default</li>
        </ol>
      </nav>
    </>
  );
};

export default BreadCrumb;
