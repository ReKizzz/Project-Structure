import { Link, useLoaderData } from "react-router-dom";

export const BreadCrumb = ({ currentLabel }: { currentLabel?: string }) => {
  const { breadcrumbs } = (useLoaderData() ?? {}) as {
    breadcrumbs?: { label: string; url: string }[];
  };

  const items = [
    ...(breadcrumbs ?? []),
    ...(currentLabel ? [{ label: currentLabel, url: "" }] : []),
  ];

  return (
    <nav className="breadcrumbs-card" aria-label="Breadcrumb">
      <ol className="breadcrumbs">
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li className="breadcrumb-item" key={`breadcrumb_${index}`}>
              {index > 0 && (
                <i className="pi pi-chevron-right" aria-hidden="true" />
              )}
              {current ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link to={item.url}>
                  <span>{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
