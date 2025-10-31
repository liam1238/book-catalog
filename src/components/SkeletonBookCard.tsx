import { Card, CardContent, Skeleton } from "@mui/material";

export default function SkeletonBookCard() {
  return (
    <Card sx={{ width: 180 }}>
      <Skeleton variant="rectangular" width={180} height={240} />
      <CardContent>
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="60%" />
      </CardContent>
    </Card>
  );
}
