import { TextField } from "@mui/material";

interface Props {
  value: string;
  onChange: (val: string) => void;
}

export default function BookSearchInput({ value, onChange }: Props) {
  return (
    <TextField
      label="Search books..."
      variant="outlined"
      size="small"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      sx={{ width: 300 }}
    />
  );
}
