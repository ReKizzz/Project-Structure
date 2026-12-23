import type { PageParams } from "./api";

export const withStatusFilter = (paginateParams: PageParams, status: string): PageParams => {
  const nextParams: PageParams = { ...paginateParams, page: 1 };

  if (status) {
    nextParams.status = status;
  } else {
    delete nextParams.status;
  }

  return nextParams;
};
