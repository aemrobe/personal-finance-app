import { SelectedIcon } from "./Icons";

function SelectOption({
  option,
  optionProperty1,
  optionProperty2,
  handleSelect,
  isUsed,
  isSelected,
  isFilterType,
  isColor,
  optionId,
  isHighlighted,
}) {
  const highlightRingStyle =
    "outline-none ring-2 ring-[var(--ring-color,var(--color-focus-ring))] ring-offset-1 ring-offset-[var(--offset-color,var(--color-offset-color))]";

  return (
    <li className="py-1" role="presentation">
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/role-supports-aria-props */}
      <div
        id={optionId}
        onClick={() => {
          handleSelect(option);
        }}
        aria-selected={isSelected}
        role="option"
        disabled={isUsed}
        aria-disabled={isUsed}
        className={`${isHighlighted ? highlightRingStyle : ""} rounded-lg  py-2 flex items-center w-full ${isUsed ? "disabled:cursor-not-allowed" : "cursor-pointer"}`}
      >
        {isColor && (
          <span
            aria-hidden="true"
            style={{ backgroundColor: option[optionProperty2] }}
            className={`inline-block w-4 h-4 rounded-full ${isUsed ? "opacity-10" : "opacity-100"}`}
          ></span>
        )}

        <span
          className={`${isColor ? "ml-3" : ""} text-left ${isFilterType && isSelected ? "text-preset-4-bold" : "text-preset-4"} capitalize ${isUsed ? "text-content-secondary" : "text-content-main"}`}
        >
          {option[optionProperty1]}
        </span>

        {isColor && (
          <span className="ml-auto text-preset-5 text-content-secondary">
            {isUsed ? "Already used" : ""}
          </span>
        )}

        {isSelected && !isUsed && (
          <>
            {!isFilterType && (
              <span className={`${!isColor ? "ml-auto" : ""} p-[0.0937rem]`}>
                <SelectedIcon className={"text-icon-success w-3.5 h-3.5"} />
              </span>
            )}

            <span className="sr-only">selected</span>
          </>
        )}
      </div>
    </li>
  );
}

export default SelectOption;
