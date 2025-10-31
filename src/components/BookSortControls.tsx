import { Box, Button } from "@mui/material";
import type { SortOrder } from "../types";

interface Props {
  sortOrder: SortOrder;
  onChange: (order: SortOrder) => void;
}

export default function BookSortControls({ sortOrder, onChange }: Props) {
  return (
    <Box display="flex" justifyContent="center" mb={2} gap={2}>
      <Button
        variant={sortOrder === "asc" ? "contained" : "outlined"}
        onClick={() => onChange("asc")}
      >
        Sort A → Z
      </Button>
      <Button
        variant={sortOrder === "desc" ? "contained" : "outlined"}
        onClick={() => onChange("desc")}
      >
        Sort Z → A
      </Button>
    </Box>
  );
}
