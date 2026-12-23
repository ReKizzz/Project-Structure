import { InputText } from "primereact/inputtext";
import { useState } from "react";
import { tooltipOptions } from "../constants/config";
import { getData, setData } from "../helpers/localstorage";

export const Search = ({ onSearch, placeholder, tooltipLabel, label, disabled }: { onSearch: (search: string) => void; placeholder?: string; tooltipLabel?: string; label?: string; disabled?: boolean }) => {
  const [keyword, setKeyword] = useState(getData<string>("search"));

  return (
    <div className="col-12 md:col-6 lg:col-4 py-3">
      <label htmlFor="tableSearch">{label}</label>
      <div className="p-inputgroup flex-1 mt-1 search">
        <InputText
          id="tableSearch"
          name="tableSearch"
          className="p-inputtext-sm w-full"
          disabled={disabled}
          placeholder={placeholder}
          value={keyword ? keyword : ""}
          tooltip={tooltipLabel}
          tooltipOptions={tooltipOptions}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyUp={(e) => {
            if (e.key === "Enter") {
              onSearch(e.currentTarget.value);
              setData("search", e.currentTarget.value);
            }
          }}
        />
        {(keyword?.length ?? 0) > 1 && (
          <div className="remove-search">
            <span
              onClick={() => {
                localStorage.removeItem("search");
                setKeyword("");
                onSearch("");
              }}
            >
              <i className="pi pi-times remove-search-icon"></i>
            </span>
          </div>
        )}
        <span
          className="p-inputgroup-addon"
          onClick={() => {
            if (keyword !== null) {
              onSearch(keyword);
              setData("search", keyword);
            }
          }}
        >
          <i className="pi pi-search"></i>
        </span>
      </div>
    </div>
  );
};
