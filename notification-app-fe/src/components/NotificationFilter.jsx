import { ToggleButton, ToggleButtonGroup } from "@mui/material";

const filters = ["All", "Placement", "Result", "Event"];

export function NotificationFilter({ value, onChange }) {
  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      onChange={onChange}
      size="small"
      sx={{
        flexWrap: "wrap",
        gap: 1,
        mb: 2,
      }}
    >
      {filters.map((filter) => (
        <ToggleButton
          key={filter}
          value={filter}
          sx={{
            textTransform: "none",
            px: 2,
          }}
        >
          {filter}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}