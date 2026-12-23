import { useEffect, useState } from "react";
import { Calendar } from "primereact/calendar";
import { Button } from "primereact/button";

export type DateFilter = { startDate: Date | ""; endDate: Date | "" };

const toCalendarDate = (value: unknown) => {
  if (value instanceof Date) return value;
  if (typeof value !== "string" || !value) return null;

  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return null;

  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const FilterByDate = ({
  onFilter,
  disabled,
  startDateValue,
  endDateValue,
  compact = false,
}: { onFilter: (filter: DateFilter) => void; label?: string; compact?: boolean; disabled?: boolean; startDateValue?: string | Date | null; endDateValue?: string | Date | null }) => {
  const [currentDate] = useState(() => new Date());
  const [startDate, setStartDate] = useState(() => toCalendarDate(startDateValue));
  const [endDate, setEndDate] = useState(() => toCalendarDate(endDateValue));

  useEffect(() => {
    setStartDate(toCalendarDate(startDateValue));
    setEndDate(toCalendarDate(endDateValue));
  }, [startDateValue, endDateValue]);

  const applyDateFilter = () => {
    if (startDate && endDate) onFilter({ startDate, endDate });
  };

  const resetDateFilter = () => {
    setStartDate(null);
    setEndDate(null);
    onFilter({ startDate: "", endDate: "" });
  };

  if (compact) return <div className="case-date-filters">
    <label htmlFor="case-from">From <Calendar inputId="case-from" dateFormat="d/m/yy" placeholder="dd/mm/yyyy" value={startDate} maxDate={endDate || currentDate} showIcon showButtonBar disabled={disabled} onChange={e=>onFilter({startDate:e.value || "",endDate:endDate || ""})}/></label>
    <label htmlFor="case-to">To <Calendar inputId="case-to" dateFormat="d/m/yy" placeholder="dd/mm/yyyy" value={endDate} minDate={startDate || undefined} maxDate={currentDate} showIcon showButtonBar disabled={disabled} onChange={e=>onFilter({startDate:startDate || "",endDate:e.value || ""})}/></label>
  </div>;
  return (
    <div className="smart-city-date-filter">
      <div className="form-group mt-1 flex flex-column md:flex-row align-items-start md:align-items-end justify-content-start">
        <Calendar
          name="startDate"
          className="p-inputtext-sm md:mr-2 sm:w-full"
          placeholder="Select Start Date"
          // showIcon
          selectionMode="single"
          disabled={disabled}
          maxDate={endDate || currentDate}
          value={startDate}
          onChange={(event) => setStartDate(event.value || null)}
        />

        <Calendar
          name="endDate"
          className="p-inputtext-sm md:ml-2 sm:w-full mt-3 md:mt-0"
          placeholder="Select End Date"
          // showIcon
          selectionMode="single"
          disabled={disabled}
          minDate={startDate || undefined}
          maxDate={currentDate}
          value={endDate}
          onChange={(event) => setEndDate(event.value || null)}
        />

        <div className="md:ml-3 mt-3 md:mt-0 flex gap-2 flex-row align-items-start justify-content-start">
          <Button
            size="small"
            icon="pi pi-check"
            className="filter-by-date__apply"
            disabled={disabled || !startDate || !endDate}
            outlined
            aria-label="Apply date filter"
            tooltip="Apply date filter"
            onClick={applyDateFilter}
          />

          <Button
            size="small"
            icon="pi pi-sync"
            className="filter-by-date__reset"
            disabled={disabled}
            outlined
            aria-label="Clear date filter"
            tooltip="Clear date filter"
            onClick={resetDateFilter}
          />
        </div>
      </div>
    </div>
  );
};
